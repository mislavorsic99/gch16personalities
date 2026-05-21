// 40개 질문 데이터 세팅
const questions = [
    { id: 1, category: "SJ", text: "모의고사보다 내신 시험을 볼 때 성적이 잘 나오는 것 같다.", yesType: "S" },
    { id: 2, category: "AO", text: "친구가 “같이 축제 무대 해볼래?”라고 하면 한 번쯤 진지하게 고민해볼 수 있다.", yesType: "A" },
    { id: 3, category: "MN", text: "수행평가 전날 새벽 늦게까지 과제를 하기보단 일찍 자고 아침에 빨리 일어나서 하는 편이다.", "yesType": "M" },
    { id: 4, category: "TR", text: "복잡한 수학 문제를 풀었을 때의 쾌감보다 풀기 싫다는 감정이 앞선다.", yesType: "T" },
    { id: 5, category: "SJ", text: "친구들과 대화할 때 수행평가 얘기보다는 모의고사 등급 컷이나 인강 강사 얘기를 할 때 더 공감된다.", yesType: "J" },
    { id: 6, category: "AO", text: "사람들 앞에 서는 상황이나 시선이 집중되는 것이 부담스럽다고 느낀다.", yesType: "O" },
    { id: 7, category: "MN", text: "시험 전날, 친구들이 다 자는 고요한 새벽 시간대에 혼자 공부 흐름이 더 잘 살아난다.", "yesType": "N" },
    { id: 8, category: "TR", text: "국어 비문학 지문을 풀 때 과학, 기술, 경제 그래프 지문이 나오면 속으로 '오예!'를 외친다.", yesType: "R" }, 
    { id: 9, category: "SJ", text: "내신 수학 준비를 할 때 푸는 문제집이 고쟁이 vs 마더텅 중 고쟁이에 가깝다.", yesType: "S" },
    { id: 10, category: "AO", text: "사람들의 기억에 남는 화려한 경험이나 무대를 만드는 것은 꽤 가치 있다고 생각한다.", yesType: "A" }, 
    { id: 11, category: "MN", text: "밤 10시~11시가 넘어가면 뇌 기능이 셧다운 되어 책을 읽어도 글자가 튕겨나간다.", "yesType": "M" },
    { id: 12, category: "TR", text: "조별 토론 때 논리로 상대를 이기는 것보다, 청중의 마음을 울리는 명연설을 하는 게 좋다.", yesType: "T" },
    { id: 13, category: "SJ", text: "내신 준비를 할 때 학습지보다는 대치동 일타 강사 인강으로 공부하는 편이다.", yesType: "J" },
    { id: 14, category: "AO", text: "축제 영상을 보면 무대 위 하이라이트보다 비하인드 장면이나 관객석 반응을 더 선호한다.", yesType: "O" },
    { id: 15, category: "MN", text: "아침에 알람이 울리면 바로 벌떡 일어나기보단 '5분만 더…'를 외치며 비몽사몽 하는 경우가 많다.", "yesType": "N" },
    { id: 16, category: "TR", text: "밤하늘의 은하수를 보면 낭만보다는 '수소와 헬륨의 핵융합 반응'이 먼저 생각난다.", yesType: "R" },
    { id: 17, category: "SJ", text: "지필평가 성적이 생각보다 한 번 낮게 나오면 멘탈이 크게 흔들리고 무력감이 찾아온다.", yesType: "S" },
    { id: 18, category: "AO", text: "버스킹 구경하다가 관객 호응을 유도할 때 나도 모르게 뛰쳐나갈 뻔한 흥이 있다.", yesType: "A" },
    { id: 19, category: "MN", text: "방학이나 주말에 시간을 보낼 때 오후 늦게 활동하기보다 오전을 꽉 채워 알차게 보내는 편이다.", "yesType": "M" },
    { id: 20, category: "TR", text: "카톡 답장을 보낼 때 내 말 한마디에 상대방이 상처받지 않을까 단어 선택을 신중히 한다.", yesType: "T" },
    { id: 21, category: "SJ", text: "수행평가를 벼락치기 하거나 최대한 미루는 편이다.", yesType: "J" },
    { id: 22, category: "AO", text: "많은 사람들 앞에서 무언가를 했을 때 돌아올 주변의 시선이나 반응이 두렵다고 느낀다.", yesType: "O" },
    { id: 23, category: "MN", text: "수행평가 보고서 아이디어나 글감은 밝은 아침보다 감성적인 밤에 더 잘 떠오른다.", "yesType": "N" },
    { id: 24, category: "TR", text: "요리 레시피에서 '소금을 적당히' 넣으라고 하면 화가 나고, 정확히 '몇 g'인지 알고 싶다.", yesType: "R" },
    { id: 25, category: "SJ", text: "수업 시간에 잠이 쏟아져도 생기부나 태도 점수 때문에 최대한 참는 편이다.", yesType: "S" },
    { id: 26, category: "AO", text: "학교생활에도 영화 속 ‘명장면’ 같이 짜릿하고 화려한 순간이 필요하다고 생각한다.", yesType: "A" },
    { id: 27, category: "MN", text: "아침 등교 준비를 허겁지겁하기보다 비교적 여유롭게 준비하고 나오는 편이다.", "yesType": "M" },
    { id: 28, category: "TR", text: "누군가 만든 눈사람을 부수는 걸 보면 그 폭력성에 감정이 이입되어 마음이 안 좋다.", yesType: "T" },
    { id: 29, category: "SJ", text: "처음 보는 생소한 모의고사 문제도 막힘없이 풀 수 있는 사고력이 있다.", yesType: "J" },
    { id: 30, category: "AO", text: "동아리 면접 때 선배들이 '장기자랑 해보세요'라고 하면 당장 문 열고 도망치고 싶다.", yesType: "O" },
    { id: 31, category: "MN", text: "시험 전날 밤을 새우거나 아주 늦은 시간까지 공부해야 시험 당일 머리가 잘 돌아간다고 느낀다.", "yesType": "N" },
    { id: 32, category: "TR", text: "사물의 작동 원리(전자기기, 자연현상, 코딩 등)를 분석하고 뜯어보며 탐구하는 것을 좋아한다.", "yesType": "R" },
    { id: 33, category: "SJ", text: "수행평가 마감 전날 밤, 밤샘 코스로 벼락치기할 때 초인적인 능력이 뿜어져 나온다.", yesType: "S" },
    { id: 34, category: "AO", text: "수련회나 장기자랑 같이 무대에 올라 끼를 보여줄 기회가 있으면 참여하는 편이다.", yesType: "A" },
    { id: 35, category: "MN", text: "오전 수업 시간이나 자습 시간에 머리가 가장 맑고 판단이 잘 되는 느낌이 든다.", "yesType": "M" },
    { id: 36, category: "TR", text: "역사 수업을 들을 때 단순 암기보다 왕들의 권력 싸움이나 비극적인 서사에 더 빠져든다.", "yesType": "T" },
    { id: 37, category: "SJ", text: "내신 대비를 할 때 학교 수업보다 인강 의존도가 아주 높다.", yesType: "J" },
    { id: 38, category: "AO", text: "축제 날에 무대 위보다 구석 부스에서 소소하게 타코야끼를 굽거나 타로카드를 봐주는 게 편하다.", yesType: "O" },
    { id: 39, category: "MN", text: "새벽까지 누워서 휴대폰을 하다가 불 끄면서 '아, 내일 아침에 조졌다'라고 후회한 적이 자주 있다.", "yesType": "N" },
    { id: 40, category: "TR", text: "소설이나 시를 읽는 것보다 과학 잡지, 최신 기술 트렌드, 데이터 통계를 보는 것이 흥미롭다.", "yesType": "R" }
];

let currentIdx = 0;

// 각 유형별 점수 누적 변수
let scores = {
    S: 0, J: 0,
    A: 0, O: 0,
    M: 0, N: 0,
    T: 0, R: 0
};

// DOM 요소 가져오기
const questionText = document.getElementById("question-text");
const progress = document.getElementById("progress");
const quizBox = document.querySelector(".quiz-box");
const circleGroup = document.querySelector(".circle-group");

// 질문 출력 함수
function showQuestion() {
    if (currentIdx >= questions.length) {
        showResult();
        return;
    }

    // 진행 바 업데이트
    const percent = ((currentIdx) / questions.length) * 100;
    progress.style.width = `${percent}%`;

    // 질문 텍스트 교체
    const q = questions[currentIdx];
    questionText.innerText = `${currentIdx + 1}. ${q.text}`;
}

// 5단계 답변 선택 시 점수 계산 로직
function handleSelect(scoreValue) {
    const q = questions[currentIdx];
    const yesType = q.yesType;
    let noType = "";

    // 상대 유형 정의
    if (q.category === "SJ") noType = yesType === "S" ? "J" : "S";
    if (q.category === "AO") noType = yesType === "A" ? "O" : "A";
    if (q.category === "MN") noType = yesType === "M" ? "N" : "M";
    if (q.category === "TR") noType = yesType === "T" ? "R" : "T";

    // 5단계 점수 처리 규칙 (가중치)
    // scoreValue 값: 큰그렇다(2), 작은그렇다(1), 보통(0), 작은아니다(-1), 큰아니다(-2)
    if (scoreValue > 0) {
        scores[yesType] += scoreValue; // '그렇다' 계열은 yesType에 가산
    } else if (scoreValue < 0) {
        scores[noType] += Math.abs(scoreValue); // '아니다' 계열은 반대 유형에 가산
    }

    // 다음 질문으로 이동
    currentIdx++;
    showQuestion();
}

// 결과 계산 및 화면 출력
function showResult() {
    progress.style.width = "100%";
    
    // 4자리 코드 조합 결정
    let resultMBTI = "";
    resultMBTI += scores.S >= scores.J ? "S" : "J";
    resultMBTI += scores.A >= scores.O ? "A" : "O";
    resultMBTI += scores.M >= scores.N ? "M" : "N";
    resultMBTI += scores.T >= scores.R ? "T" : "R";

    // 결과 설명 매칭 (학교 맞춤형 간단 코멘트 예시)
    let description = "";
    if(resultMBTI.startsWith("S")) {
        description += "🔬 당신은 꼼꼼한 내신의 신 수시파이터이며, ";
    } else {
        description += "⚡ 당신은 모의고사 올인형 정시 파이터이터이며, ";
    }

    // 설문 영역을 결과창으로 변환
    quizBox.innerHTML = `
        <div class="result-container">
            <h3 class="result-title">나의 제철고 성향은?</h3>
            <div class="result-code">${resultMBTI}</div>
            <p class="result-desc">${description} 학교 생활을 자신만의 스타일로 개척해나가는 제철고인입니다!</p>
            <button class="retry-btn" onclick="location.reload()">다시 테스트하기</button>
        </div>
    `;
}

// 5단계 동그라미 버튼 이벤트 바인딩
circleGroup.addEventListener("click", (e) => {
    if (e.target.classList.contains("circle")) {
        const val = parseInt(e.target.getAttribute("data-value"));
        handleSelect(val);
    }
});

// 앱 시작
showQuestion();