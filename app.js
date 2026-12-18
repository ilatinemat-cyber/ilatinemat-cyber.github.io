document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.getElementById('menuToggle');
  const menu=document.getElementById('mobileMenu');
  if(toggle&&menu){toggle.addEventListener('click',()=>menu.classList.toggle('open'));document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target))menu.classList.remove('open')});}
  document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
  document.querySelectorAll('[data-soon]').forEach(btn=>btn.addEventListener('click',()=>alert('جزئیات و خرید این محصول پس از راه‌اندازی فروشگاه اعلام می‌شود.')));
  document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{
    e.preventDefault();
    const type=form.dataset.demoForm, data=Object.fromEntries(new FormData(form).entries());
    const msg=form.querySelector('.form-message');
    if(type==='register'){
      const users=JSON.parse(localStorage.getItem('arsenal_demo_users')||'{}');
      if(users[data.username]){msg.textContent='این نام کاربری قبلاً در این مرورگر ثبت شده است.';return;}
      users[data.username]={email:data.email,password:data.password};
      localStorage.setItem('arsenal_demo_users',JSON.stringify(users));
      msg.textContent='حساب نمایشی ساخته شد. برای ورود از صفحه ورود استفاده کن.';
      form.reset();
    }else if(type==='login'){
      const users=JSON.parse(localStorage.getItem('arsenal_demo_users')||'{}');
      if(users[data.username]&&users[data.username].password===data.password){
        localStorage.setItem('arsenal_demo_current',data.username);
        msg.textContent='ورود آزمایشی موفق بود؛ حساب فقط روی همین مرورگر شناخته می‌شود.';
      }else msg.textContent='اطلاعات واردشده پیدا نشد. ابتدا حساب نمایشی بساز.';
    }else if(type==='ticket'){
      const tickets=JSON.parse(localStorage.getItem('arsenal_demo_tickets')||'[]');
      tickets.push({...data,createdAt:new Date().toISOString(),status:'در انتظار بررسی'});
      localStorage.setItem('arsenal_demo_tickets',JSON.stringify(tickets));
      msg.textContent='درخواست به‌صورت آزمایشی در همین مرورگر ذخیره شد؛ هنوز برای مدیریت ارسال نمی‌شود.';
      form.reset();
    }
  }));
});
