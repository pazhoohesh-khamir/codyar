from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
 a=b.new_page();a.set_default_timeout(2300);err=[];a.on('pageerror',lambda e:err.append(str(e)));a.goto(Path(__file__).resolve().parent.joinpath('dist/index.html').resolve().as_uri());a.wait_for_timeout(400);print(err,a.locator('body').inner_text()[:100]);a.screenshot(path='shot.jpg')
 def c(s):a.get_by_text(s,exact=True).first.click()
 c('شروع گرایش‌یابی');a.locator('select').first.select_option('6');c('ادامه')
 for i in range(7):
  a.locator('.wide').first.click();c('ادامه' if i<6 else 'دیدن پیشنهادها')
 assert a.locator('section').count()==1
 c('نقشه راه');c('صفحه ۱۴');a.wait_for_function('document.querySelector("img").naturalWidth>500');c('بستن تصویر ×');c('تمرین دفاع');a.locator('select').nth(3).select_option('1');a.get_by_text('شروع جلسه').first.click();c('ضبط پاسخ');a.wait_for_timeout(550);c('توقف و ذخیره');a.wait_for_selector('audio');c('دیدن نمونه پاسخ');c('نیاز به تمرین');c('مرور ضعف‌ها');assert '۱ سؤال' in a.locator('body').inner_text()
 c('مربی');a.get_by_text('ساخت برگه').first.click();c('افزودن پاسخ‌نامه');assert a.locator('.hint').count()
 a.reload();c('کارنامه');assert '۱ از ۱٬۰۰۰' in a.locator('body').inner_text()
 a.set_viewport_size({'width':360,'height':750})
 for s in ['خانه','مسیر من','دفاع من','راهنما','کارنامه']:
  c(s);assert a.evaluate('document.documentElement.scrollWidth<=360'),s
 print('passed',err);assert not err
