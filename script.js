// 데이터
const data = {
  "세계관": "NMIXX 세계관: 'MIXXTOPIA'라는 세계를 배경으로, 다양한 장르와 콘셉트를 자유롭게 넘나들며 새로운 음악적 세계를 창조한다는 설정.",
  "릴리": "릴리: 메인 보컬, 맑고 청량한 목소리로 팀의 중심을 잡는 멤버.",
  "해원": "해원: 리더, 안정적인 보컬과 따뜻한 리더십으로 팀을 이끈다.",
  "설윤": "설윤: 퍼포먼스와 비주얼 담당, 무대 위에서 빛나는 존재감.",
  "배이": "배이: 보컬과 댄스 모두 뛰어난 올라운더.",
  "지우": "지우: 랩과 댄스에 강점이 있으며 카리스마 넘치는 무대 매력.",
  "규진": "규진: 막내, 에너지와 귀여움으로 팀 분위기를 밝게 만든다.",
  "데뷔일": "NMIXX 데뷔일: 2022년 2월 22일, 싱글 앨범 'AD MARE'로 데뷔.",
  "팬덤명": "NMIXX 팬덤명: 'NSWER' (엔써) — 'NMIXX's answer'라는 의미로, 팬들이 그룹의 여정에 함께 답을 찾아간다는 뜻."
};

// 요소 선택
const worldviewBtn = document.getElementById("worldview-btn");
const membersBtn = document.getElementById("members-btn");
const debutBtn = document.getElementById("debut-btn");
const fandomBtn = document.getElementById("fandom-btn");
const memberButtons = document.querySelector(".member-buttons");
const infoSection = document.getElementById("info-section");

// 세계관 버튼
worldviewBtn.addEventListener("click", () => {
  infoSection.innerHTML = `<h2>세계관</h2><p>${data["세계관"]}</p>`;
  localStorage.setItem("lastSelection", "세계관");
});

// 멤버소개 버튼 → 멤버 버튼 표시
membersBtn.addEventListener("click", () => {
  memberButtons.classList.remove("hidden");
  infoSection.innerHTML = `<h2>멤버소개</h2><p>아래에서 멤버를 선택해주세요 🐬</p>`;
});

// 멤버 버튼 클릭
document.querySelectorAll(".member-buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    const memberName = btn.dataset.member;
    infoSection.innerHTML = `<h2>${memberName}</h2><p>${data[memberName]}</p>`;
    localStorage.setItem("lastSelection", memberName);
  });
});

// 데뷔일 버튼
debutBtn.addEventListener("click", () => {
  infoSection.innerHTML = `<h2>데뷔일</h2><p>${data["데뷔일"]}</p>`;
  localStorage.setItem("lastSelection", "데뷔일");
});

// 팬덤명 버튼
fandomBtn.addEventListener("click", () => {
  infoSection.innerHTML = `<h2>팬덤명</h2><p>${data["팬덤명"]}</p>`;
  localStorage.setItem("lastSelection", "팬덤명");
});

// 페이지 로드 시 마지막 선택 불러오기
window.addEventListener("load", () => {
  const lastSelection = localStorage.getItem("lastSelection");
  if (lastSelection && data[lastSelection]) {
    infoSection.innerHTML = `<h2>${lastSelection}</h2><p>${data[lastSelection]}</p>`;
    if (["릴리","해원","설윤","배이","지우","규진"].includes(lastSelection)) {
      memberButtons.classList.remove("hidden");
    }
  }
});
