const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];

const progressBar = $('#progressBar');
const sidebar = $('#sidebar');
const backdrop = $('#backdrop');
const openButtons = [$('#openMenuBtn'), $('#floatingMenuBtn')].filter(Boolean);
const closeBtn = $('#closeMenuBtn');

function openMenu(){
  sidebar.classList.add('open');
  backdrop.classList.add('show');
  document.body.style.overflow='hidden';
}
function closeMenu(){
  sidebar.classList.remove('open');
  backdrop.classList.remove('show');
  document.body.style.overflow='';
}
openButtons.forEach(btn => btn.addEventListener('click', openMenu));
closeBtn.addEventListener('click', closeMenu);
backdrop.addEventListener('click', closeMenu);

$('#toc').addEventListener('click', e => {
  if(e.target.tagName === 'A') closeMenu();
});

window.addEventListener('scroll', () => {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const scrollHeight = doc.scrollHeight - doc.clientHeight;
  progressBar.style.width = `${scrollHeight ? (scrollTop/scrollHeight)*100 : 0}%`;
});

const sections = $$('main section[id]');
const tocLinks = $$('#toc a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, {rootMargin:'-35% 0px -55% 0px', threshold:0});

sections.forEach(section => observer.observe(section));

const scenarios = [
  'Không có người xem trong 3 phút đầu.',
  'Khách bình luận: “Sao mắc vậy?”',
  'Khách hỏi một thông tin bạn không chắc chắn.',
  'Khách yêu cầu: “Cho số điện thoại để tôi mua ngoài.”',
  'Khách nói: “Shop khác bán rẻ hơn nhiều.”',
  'Khách bình luận tiêu cực về chất lượng.',
  'Bạn đang nói thì quên hoàn toàn kịch bản.',
  'Micro chập chờn khi đang demo.',
  'Sản phẩm vừa giới thiệu hết hàng.',
  'Khách hỏi: “Sản phẩm này chữa bệnh được không?”',
  'Khách hỏi: “Có giảm cân không?”',
  '10 phút không có ai bình luận.',
  'Khách yêu cầu chuyển qua Zalo để đặt hàng.',
  'Khách hỏi về chứng nhận nhưng bạn chưa kiểm tra.',
  'Khách liên tục spam comment gây rối.'
];

const scenarioText = $('#scenarioText');
$('#randomScenarioBtn').addEventListener('click', () => {
  const s = scenarios[Math.floor(Math.random()*scenarios.length)];
  scenarioText.textContent = s;
});

function showToast(text='Đã sao chép!'){
  const toast = $('#toast');
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 1600);
}

$$('.rescue').forEach(btn => {
  btn.addEventListener('click', async () => {
    try{
      await navigator.clipboard.writeText(btn.textContent.trim());
      btn.classList.add('copied');
      setTimeout(()=>btn.classList.remove('copied'), 700);
      showToast('Đã sao chép câu gợi ý');
    }catch{
      showToast('Không thể sao chép tự động');
    }
  });
});

$('#copyPromptBtn').addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText($('#promptText').innerText);
    showToast('Đã sao chép prompt');
  }catch{
    showToast('Không thể sao chép tự động');
  }
});

const checklistBoxes = $$('#tai-khoan input[type=checkbox], #checklist input[type=checkbox]');
const checkPercent = $('#checkPercent');
const checkBar = $('#checkBar');

function updateChecklist(){
  const total = checklistBoxes.length;
  const checked = checklistBoxes.filter(x => x.checked).length;
  const percent = Math.round((checked/total)*100);
  checkPercent.textContent = `${percent}%`;
  checkBar.style.width = `${percent}%`;
  localStorage.setItem('tiktok-live-checklist', JSON.stringify(checklistBoxes.map(x => x.checked)));
}

const saved = JSON.parse(localStorage.getItem('tiktok-live-checklist') || '[]');
checklistBoxes.forEach((box, i) => {
  if(saved[i]) box.checked = true;
  box.addEventListener('change', updateChecklist);
});
updateChecklist();

document.addEventListener('keydown', e => {
  if(e.key === 'Escape') closeMenu();
});
