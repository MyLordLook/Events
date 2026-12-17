/* Keep the branded loading moment brief and reveal without navigating away. */
(() => { const overlay=document.querySelector('[data-loading]'); const page=document.querySelector('[data-campaign]'); if(!overlay||!page)return; window.setTimeout(()=>{overlay.classList.add('fade-out');page.classList.add('ready');window.setTimeout(()=>{overlay.hidden=true},340)},800); })();
