"""Browser QA for Pages, all independent demos and all actually packed artifacts."""
import os, tarfile, tempfile
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

root=Path(os.environ.get("HALFTONE_ROOT",".")).resolve()
dist=root/"dist"
components={
  "signal-toggle":"relay-toggle","panel-counter":"relay-counter","frame-tabs":"relay-tabs",
  "panel-peel":"relay-peel","press-copy":"relay-copy","ink-split":"relay-split",
}
def offline(route, directory):
    path=urlparse(route.request.url).path.lstrip("/")
    if not path or path.endswith("/"): path+="index.html"
    file=(directory/path).resolve()
    if directory not in file.parents or not file.is_file():
        route.fulfill(status=404,body="Not found")
        return
    mime={"html":"text/html","js":"text/javascript","css":"text/css","json":"application/json"}
    route.fulfill(path=file,content_type=mime.get(file.suffix.lstrip("."),"text/plain"))

def routed(directory):
    return lambda route: offline(route,directory)

def run_one(page,base,slug,tag):
    page.goto(base+slug+"/")
    assert page.evaluate("tags=>tags.filter(n=>customElements.get(n))",list(components.values()))==[tag]
    expect(page.locator(tag)).to_be_visible()
    if slug!="panel-peel":
      expect(page.locator(".relay-shop")).to_be_visible()
      assert page.locator(".rs-stage").evaluate("(e)=>e.getBoundingClientRect().height")>=100
    if slug=="signal-toggle":
      page.locator(tag+" button").click()
      expect(page.locator("[data-indicator]")).to_have_text("ON")
    elif slug=="panel-counter":
      page.locator('[data-step="1"]').click()
      expect(page.locator(tag+" output")).to_have_text("5 / 12")
    elif slug=="frame-tabs":
      first=page.get_by_role("tab",name="Sketch")
      first.focus();first.press("ArrowRight")
      expect(page.get_by_role("tab",name="Ink")).to_have_attribute("aria-selected","true")
    elif slug=="panel-peel":
      grip=page.locator("[data-peel-grip]");grip.scroll_into_view_if_needed()
      b=grip.bounding_box();x=b["x"]+b["width"]*.8;y=b["y"]+b["height"]*.3
      page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-150,y+96,steps=8);page.mouse.up()
      expect(page.locator(tag+" details")).to_have_attribute("open","")
    elif slug=="press-copy":
      page.get_by_role("button",name="Copy").click()
      expect(page.locator("[data-copy-status]")).to_have_text("Copied.")
    else:
      page.locator(tag+" input").focus()
      page.locator(tag+" input").press("End")
      expect(page.locator(tag+" output")).to_have_text("100% red")

with tempfile.TemporaryDirectory(prefix="halftone-browser-packs-") as temp, sync_playwright() as pw:
    archives=Path(temp)
    for slug in components:
        tarballs=list((root/"component-dist").glob("brajesh31-dev-halftone-relay-ui-"+slug+"-*.tgz"))
        assert len(tarballs)==1
        with tarfile.open(tarballs[0]) as tar:
            tar.extractall(archives/slug,filter="data")
    browser=pw.chromium.launch(executable_path=os.environ.get("HALFTONE_CHROME"),args=["--no-sandbox"])
    page=browser.new_page(viewport={"width":1280,"height":860},permissions=["clipboard-read","clipboard-write"])
    errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.route("https://gallery.test/**",lambda r:offline(r,dist))
    page.goto("https://gallery.test/")
    assert page.evaluate("tags=>tags.every(n=>customElements.get(n))",list(components.values()))
    assert page.locator(".component-link").count()==6
    for slug,tag in components.items():
        run_one(page,"https://gallery.test/",slug,tag)
        base="https://pkg-"+slug+".test/"
        page.route(base+"**",routed(archives/slug/"package"))
        run_one(page,base,slug,tag)
    page.goto("https://gallery.test/src/index.js")
    expect(page.locator("body")).to_contain_text("halftone-relay-ui.js")
    mobile=browser.new_page(viewport={"width":390,"height":844},has_touch=True,is_mobile=True,reduced_motion="reduce")
    mobile.route("https://gallery.test/**",lambda r:offline(r,dist))
    for slug,tag in components.items():
        mobile.goto("https://gallery.test/"+slug+"/")
        expect(mobile.locator(tag)).to_be_visible()
        assert mobile.evaluate("document.documentElement.scrollWidth===innerWidth"),slug
    mobile.goto("https://gallery.test/signal-toggle/")
    mobile.locator("relay-toggle button").tap()
    expect(mobile.locator("[data-indicator]")).to_have_text("ON")
    assert mobile.evaluate("document.querySelector('relay-toggle').getAnimations({subtree:true}).length===0")
    assert errors==[],errors
    browser.close()
    print("Chromium: umbrella, 6 Pages demos, 6 packed demos, per-realm tag isolation, native controls, standalone art, copy, true peel, mobile and reduced motion passed.")
