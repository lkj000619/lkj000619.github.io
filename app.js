    const photoAssets = {"board":"./assets/board.jpg","cad":"./assets/cad.png","cart_actual":"./assets/cart_actual.jpg","cart_poster":"./assets/cart_poster.jpg","cart_side":"./assets/cart_side.jpg","drive2":"./assets/drive2.jpg","flight_poster":"./assets/flight_poster.jpg","frame":"./assets/frame.jpg","hub":"./assets/hub.jpg","koko":"./assets/koko.jpg","koko_chassis":"./assets/koko_chassis.jpg","koko_pcb":"./assets/koko_pcb.jpg","koko19_actual":"./assets/koko19_actual.jpg","koko19_stairs":"./assets/koko19_stairs.jpg","koko21_actual":"./assets/koko21_actual.jpg","koko21_structure":"./assets/koko21_structure.jpg","led":"./assets/led.jpg","led_control":"./assets/led_control.jpg","meter_actual":"./assets/meter_actual.jpg","meter_poster":"./assets/meter_poster.jpg","mir":"./assets/mir.jpg","mir_close":"./assets/mir_close.jpg","mir_model":"./assets/mir_model.jpg","mk_poster":"./assets/mk_poster.jpg","quota":"./assets/quota.png","seq":"./assets/seq.jpg","veda_room":"./assets/veda_room.jpg","veda_setup":"./assets/veda_setup.jpg","yaw_poster":"./assets/yaw_poster.jpg"};
    const localClips = {"cart":"./assets/cart.mp4","flight":"./assets/flight.mp4","meter":"./assets/meter.mp4","mk":"./assets/mk.mp4","yaw":"./assets/yaw.mp4"};

    const svgDiagrams = {
      tcp: `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TCP 다중 클라이언트와 제어권 서버 구조">
        <g font-family="Space Grotesk, Noto Sans KR, sans-serif" font-size="11" fill="#1f1e1b">
          <rect x="10" y="18" width="96" height="36" fill="#fcf0be" stroke="#1f1e1b" stroke-width="1.3"/>
          <text x="58" y="34" text-anchor="middle" font-weight="700">PC A (제어권)</text>
          <text x="58" y="47" text-anchor="middle" font-size="9.5" fill="#59564e">select()</text>
          <rect x="10" y="76" width="96" height="36" fill="#ffffff" stroke="#b8b4a8" stroke-dasharray="3 2"/>
          <text x="58" y="92" text-anchor="middle" font-weight="600">PC B (조회)</text>
          <text x="58" y="105" text-anchor="middle" font-size="9.5" fill="#59564e">select()</text>
          <rect x="10" y="134" width="96" height="36" fill="#ffffff" stroke="#b8b4a8" stroke-dasharray="3 2"/>
          <text x="58" y="150" text-anchor="middle" font-weight="600">PC C (조회)</text>
          <text x="58" y="163" text-anchor="middle" font-size="9.5" fill="#59564e">select()</text>
          <line x1="106" y1="36" x2="146" y2="82" stroke="#1f1e1b" stroke-width="1.4"/>
          <line x1="106" y1="94" x2="146" y2="94" stroke="#858176" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="106" y1="152" x2="146" y2="106" stroke="#858176" stroke-width="1" stroke-dasharray="3 2"/>
          <rect x="146" y="48" width="110" height="92" fill="#ffffff" stroke="#1f1e1b" stroke-width="1.4"/>
          <rect x="146" y="48" width="110" height="22" fill="#1f1e1b"/>
          <text x="201" y="63" text-anchor="middle" fill="#faf9f6" font-weight="600" font-size="10">RPi4 C 데몬</text>
          <text x="201" y="88" text-anchor="middle" font-size="10">epoll() · mutex</text>
          <text x="201" y="106" text-anchor="middle" font-size="9.5" fill="#6f5400" font-weight="700">active_client_fd</text>
          <text x="201" y="123" text-anchor="middle" font-size="9.5" fill="#59564e">dlopen(.so)</text>
          <line x1="256" y1="74" x2="278" y2="56" stroke="#1f1e1b" stroke-width="1.2"/>
          <line x1="256" y1="94" x2="278" y2="94" stroke="#1f1e1b" stroke-width="1.2"/>
          <line x1="256" y1="114" x2="278" y2="132" stroke="#1f1e1b" stroke-width="1.2"/>
          <rect x="278" y="38" width="72" height="32" fill="#f2f0ea" stroke="#b8b4a8"/>
          <text x="314" y="58" text-anchor="middle" font-size="9.5">LED·부저</text>
          <rect x="278" y="78" width="72" height="32" fill="#f2f0ea" stroke="#b8b4a8"/>
          <text x="314" y="98" text-anchor="middle" font-size="9.5">7-Segment</text>
          <rect x="278" y="118" width="72" height="32" fill="#f2f0ea" stroke="#b8b4a8"/>
          <text x="314" y="138" text-anchor="middle" font-size="9.5">I²C YL-40</text>
        </g>
      </svg>`,
      verilog: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Verilog 핑퐁 게임 입출력 블록도">
        <g font-family="Space Grotesk, Noto Sans KR, sans-serif" font-size="11" fill="#1f1e1b">
          <rect x="12" y="28" width="84" height="40" fill="#fcf0be" stroke="#1f1e1b" stroke-width="1.2"/>
          <text x="54" y="46" text-anchor="middle" font-weight="600" font-size="10">택트 스위치</text>
          <text x="54" y="59" text-anchor="middle" font-size="9.5" fill="#59564e">시작·리셋</text>
          <rect x="12" y="84" width="84" height="40" fill="#fcf0be" stroke="#1f1e1b" stroke-width="1.2"/>
          <text x="54" y="102" text-anchor="middle" font-weight="600" font-size="10">키패드</text>
          <text x="54" y="115" text-anchor="middle" font-size="9.5" fill="#59564e">하단 바 조작</text>
          <line x1="96" y1="48" x2="128" y2="66" stroke="#1f1e1b" stroke-width="1.2"/>
          <line x1="96" y1="104" x2="128" y2="86" stroke="#1f1e1b" stroke-width="1.2"/>
          <rect x="128" y="34" width="104" height="84" fill="#ffffff" stroke="#1f1e1b" stroke-width="1.4"/>
          <rect x="128" y="34" width="104" height="22" fill="#1f1e1b"/>
          <text x="180" y="49" text-anchor="middle" fill="#faf9f6" font-weight="600" font-size="10">Verilog Logic</text>
          <text x="180" y="75" text-anchor="middle" font-size="10" fill="#6f5400" font-weight="700">클럭 분주 조정</text>
          <text x="180" y="94" text-anchor="middle" font-size="9.5" fill="#59564e">공 이동·충돌</text>
          <text x="180" y="108" text-anchor="middle" font-size="9.5" fill="#59564e">점수 갱신</text>
          <line x1="232" y1="62" x2="262" y2="48" stroke="#1f1e1b" stroke-width="1.2"/>
          <line x1="232" y1="90" x2="262" y2="104" stroke="#1f1e1b" stroke-width="1.2"/>
          <rect x="262" y="28" width="86" height="40" fill="#fcf0be" stroke="#1f1e1b" stroke-width="1.2"/>
          <text x="305" y="46" text-anchor="middle" font-weight="600" font-size="10">LED 매트릭스</text>
          <text x="305" y="59" text-anchor="middle" font-size="9.5" fill="#59564e">10 × 14 화면</text>
          <rect x="262" y="84" width="86" height="40" fill="#fcf0be" stroke="#1f1e1b" stroke-width="1.2"/>
          <text x="305" y="102" text-anchor="middle" font-weight="600" font-size="10">7-Segment</text>
          <text x="305" y="115" text-anchor="middle" font-size="9.5" fill="#59564e">8자리 점수</text>
        </g>
      </svg>`
    };

    const mediaPacks = {
      drone: {
        title: "가상 비행 영상과 설계 도면",
        tip: "모든 영상은 무음입니다. 사진·도면은 눌러서 확대할 수 있습니다.",
        gridClass: "",
        items: [
          { clip: "yaw", name: "1세대 M6 · 수직축 회전", time: "18초", caption: "동축반전 모듈들이 떠올라 수직축으로 회전한 뒤 착륙하는 가상 시뮬레이션입니다." },
          { clip: "flight", name: "단일 모듈 가상 비행", time: "6초", caption: "단일 모듈이 떠 있는 가상 장면입니다. 영상만으로 실제 기체 크기는 알 수 없습니다." },
          { key: "cad", name: "별도 설계안 · 28인치 단일 모듈", caption: "프로펠러 전개·수납 모습과 내부 배터리 배치를 비교한 CAD 도면입니다(2026-12-02)." },
          { key: "seq", name: "1세대 M6 · 회전 연속 장면", caption: "이륙부터 착륙까지 아홉 장면을 시간순으로 배열한 기록입니다." }
        ]
      },
      koko21: {
        title: "차체 주행 영상과 내부 배치",
        tip: "복도 주행 영상은 로봇팔·플리퍼 장착 전 상태입니다.",
        gridClass: "is-mk2",
        items: [
          { clip: "mk", name: "복도 주행", time: "9초", shot: "2021-11-15", caption: "로봇팔과 플리퍼를 달기 전, 궤도형 차체만 복도에서 앞뒤로 주행합니다." },
          { key: "drive2", name: "차체 상부", shot: "2021-11-15", caption: "두 궤도 사이의 모터, 전원선, 제어 보드 배치입니다." }
        ]
      },
      cart: {
        title: "조립 과정 영상과 구동부 사진",
        tip: "영상은 조립 기록이며 사람을 따라 주행하는 장면은 포함하지 않습니다.",
        gridClass: "is-cart",
        items: [
          { clip: "cart", name: "바퀴 장착 상태", time: "8초", shot: "2022-11-06", caption: "측판과 바퀴 안쪽 축을 따라 촬영한 조립 기록입니다." },
          { key: "frame", name: "측판과 바닥판", shot: "2022-11-05", caption: "측판을 세워 볼트로 고정한 단계입니다." },
          { key: "hub", name: "바퀴 안쪽 연결", shot: "2022-11-06", caption: "붉은 바퀴 안쪽에 노란 부품과 검은 측판이 이어집니다." }
        ]
      },
      meter: {
        title: "실물 LCD 상태 영상과 사용량 화면",
        tip: "7초 영상은 35.25초 관측 표본과 별도 편집된 상태 표시 예시입니다.",
        gridClass: "is-meter",
        items: [
          { clip: "meter", name: "연결 상태 표시", time: "7초", shot: "2026-10-10", caption: "USB 연결 상태, 수신 후 경과 시간, CRC 검사 결과가 표시됩니다." },
          { key: "quota", name: "사용량 표시 화면", shot: "2026-10-10", caption: "5시간·168시간 기준 사용량과 남은 비율을 두 줄로 나눴습니다(세션 식별자 제외)." }
        ]
      }
    };

    // owner types: 'own' (직접 구현/수정), 'lead' (설계·시험·판단), 'ai' (AI 구현/수행), 'team' (팀원 담당)
    const projectData = {
      bluedot: {
        short: "블루닷 · AV1 인코더",
        context: "경력 · Odyssey · AV1 인코더 칩 설계팀 (직위 Pro)",
        title: "블루닷 · Video Codec Expert",
        period: "2025.02.17 ~ 2026.03.12",
        purpose: "AV1 인코더 C 참조 모델을 개선·검증하고, 별도 업무로 FPGA 보드의 제어 명령과 출력 정합성 검증을 지원했습니다.",
        role: "① C 참조 모델의 알고리즘·10비트 기록 오류·Lookahead 메모리 수정과 정합성 자동화 ② FPGA 보드 검증 지원과 출력 비교 자동화 ③ 개발 머신 운영 인계(별도 업무).",
        split: "보드·RTL 설계는 하드웨어팀, OpenCL/XRT 호스트 기본 구조와 개선 방향 제안은 선임 담당. 본인은 C 코드 수정·사양 대조·trace/dump 비교·간단한 호스트 오류 수정을 수행했습니다.",
        decision: "연산 결과가 다르면 비교 근거인 중간 기록 자체가 온전한지 먼저 확인했고, 최종 출력 불일치는 단계별 기록을 순서대로 대조해 처음 갈라진 지점을 좁혔습니다.",
        result: "C 모델 10비트 시험 일치 확인·재보고, Lookahead 수정 후 1080p htop 프로세스 메모리 약 8GB → 약 4GB(근사치) 관찰, 기존 Jenkins 서버에 C 모델용·HW 비교용 시험 2종 추가.",
        diagramLabel: "두 업무의 작업·검증 흐름 (구분 표기)",
        diagrams: [
          {
            title: "① AV1 C 참조 모델 개선·오류 수정",
            sub: "소프트웨어 참조 코드 기준",
            steps: [
              { text: "선임 개선안·시험 목록", owner: "team", label: "선임·팀" },
              { text: "경로·할당·기록 추적", owner: "own", label: "직접" },
              { text: "필터·10비트·메모리 수정", owner: "own", label: "직접" },
              { text: "Valgrind·trace·AWCY", owner: "own", label: "직접 검증" },
              { text: "브랜치 반영·보고", owner: "own", label: "직접" }
            ]
          },
          {
            title: "② FPGA 보드 연동·출력 검증 지원",
            sub: "설계 비트스트림 탑재 보드",
            steps: [
              { text: "동일 시험 영상 입력", owner: "own", label: "직접" },
              { text: "출력 비트스트림 diff", owner: "own", label: "직접" },
              { text: "전처리→예측→시간축 필터 대조", owner: "own", label: "trace·dump" },
              { text: "단순 호스트 C 수정", owner: "own", label: "보고 후" },
              { text: "내부 연산·재현 조건 공유", owner: "team", label: "선임·RTL 협업" }
            ]
          }
        ],
        diagramNote: "C 모델의 10비트 수정·Lookahead 메모리 수치는 ① 업무이며, ② FPGA 비교의 입력 비트 깊이(10비트 시험 여부)는 기록상 미확인입니다.",
        steps: [
          ["①-1. 부호화 알고리즘 개선과 지표별 비교 (C 참조 모델)",
           "보간 필터 선택 결과가 최종 예측 후보 평가 단계까지 전달되는 경로를 추적해 필터 종류도 고려하도록 수정했습니다. 블록별 필터와 오차 제곱합(SSE) trace를 출력하고 AWCY에서 PSNR·SSIM·VMAF와 비트레이트 곡선을 비교했습니다. 지표가 같은 방향으로 움직이지 않아 필터 조건과 적용 위치를 나눠 재시험했습니다. 저해상도 영상의 고비트레이트 구간에서는 시간축 필터를 끈 쪽이 유리한 조건을 확인해 강도 조절안을 시험하고 개발 브랜치에 선택 옵션으로 반영했습니다(제품 기본값 채택은 미확인). 이 외에도 8×8 예측 후보 구성 시험, 다중·단일 타일 중간값 기록과 전파 누락 수정, 관심영역(ROI)·적응형 양자화 조정값 계산 수정(일부 조건 화질 저하 관찰), 오프셋 반올림 오류 수정을 수행했습니다(일부 실험안 되돌림, 일부 타일 배치 추가 평가 필요)."],
          ["①-2. 10비트 기록 오류 추적과 수정 (C 참조 모델 한정)",
           "8비트 시험 통과 뒤 10비트 점검을 요청받아 시험 목록을 돌리던 중 불일치를 발견했습니다. 선임과 점검 범위를 논의해 프레임 처리 경로를 따라갔으나, 중간 기록 파일 크기 이상과 루프 필터 기록 중 segmentation fault 때문에 연산 오류인지 기록 누락인지 구분하기 어려웠습니다. 8비트와 10비트의 샘플당 바이트 수 차이를 프레임 버퍼 할당과 파일 기록 크기에 반영하고, 중간값 복사 누락 보완과 루프 필터 기록 코드의 영상 크기·메모리 정렬 점검을 마쳤습니다. Valgrind로 메모리 접근 오류를 확인한 뒤 최초 실패한 10비트 시험을 재실행해 참조 기록 일치를 확인·보고했습니다(AWCY 화질 전후 비교도 수행했으나 변화 결과 미확인)."],
          ["①-3. Lookahead 중복 메모리 할당 정리 (약 8GB → 약 4GB)",
           "입사 시 여러 선임이 개발한 C 코드가 있었습니다. 선임이 중복 사용 가능성과 조사 방향을 알려주었고, 본인은 할당 위치와 구조체 수명을 추적해 구조체를 정리하고 불필요한 동적 할당을 줄였습니다. 동일 1080p 조건의 htop 기준 해당 프로세스 메모리가 약 8GB에서 약 4GB로 줄었고 수정 직후 출력 정합성을 재시험했습니다(원본 로그·표시 열·최대치 여부·비트 단위 일치 로그는 미보관, 구조체 패딩 단독 귀속이나 칩·시스템 절감률로 환산 불가)."],
          ["②. 선임 호스트 프로그램 기반 FPGA 검증 지원",
           "하드웨어팀 설계 비트스트림이 이미 탑재된 Xilinx FPGA 보드에서 선임이 작성한 OpenCL/XRT 호스트 C 프로그램을 실행해 엑셀 사양서의 비트 단위 제어 레지스터와 온보드 DDR 입출력을 대조했습니다. 설계 비트스트림과 비교 대상인 AV1 출력 비트스트림을 구분해, 동일 영상 결과를 diff로 비교하고 불일치 시 전처리·예측 분석·시간축 필터링 순서로 C trace와 FPGA dump를 대조해 마지막 일치 단계와 첫 불일치 단계를 찾았습니다. 간단한 호스트 C 오류는 선임에게 보고 후 직접 수정·재시험했고, 보드 내부 연산 등 추가 분석이 필요한 경우 영상·해상도·옵션과 첫 불일치 단계를 선임 및 RTL 담당자와 공유했습니다(최초 관찰 지점을 근본 원인으로 단정하지 않음)."],
          ["검증 자동화 2종과 푸시 전 회귀 습관 변화",
           "기존 Jenkins 서버에 두 시험을 별도로 추가했습니다. C 모델 정합성 시험에는 해상도·키/GF 간격·CRF·비트 깊이·지연 조건을 반영했고, 이 과정에서 10비트+홀수 폭 입력 변환 문제와 max-gf-interval=1 지연 모드·Lookahead 풀 문제를 확인했습니다. GitLab 개발 브랜치에 새 커밋이 있으면 야간에 최소 시험 목록을 실행하고(월요일 별도 설정 병행), Slack 실패 알림을 받으면 최근 푸시와 로그를 대조해 실패 영상·옵션을 담당자에게 알렸습니다(직접 수정 가능한 오류는 수정 후 공유). 별도로 C·FPGA 비트스트림 비교용 Jenkins 파이프라인 스크립트를 작성했습니다. 입사 초기 회귀 점검 비용이 크다는 피드백 이후에는 푸시 전 여러 해상도로 인코딩하고 복원 프레임을 비교하는 습관을 들였습니다."]
        ],
        tableTitle: "업무 영역별 본인 범위와 검증 경계 요약",
        tableHeaders: ["업무 구분", "핵심 수행 내용", "본인 범위 / 협업", "확인 한계"],
        tableRows: [
          ["C 모델 · 알고리즘", "보간 필터 RDO, 시간축 필터 옵션, ROI·타일·반올림 수정", "방향 제안 선임 / 코드 적용·AWCY 비교 본인", "일괄 압축률·기본값 채택 미확인"],
          ["C 모델 · 10비트", "샘플 바이트 수 기준 버퍼·기록 크기, 복사 누락·정렬 점검", "범위 논의 선임 / 코드 추적·Valgrind·재시험 본인", "FPGA 10비트 시험 미확인"],
          ["C 모델 · 메모리", "Lookahead 구조체 정리·중복 동적 할당 제거", "조사 단서 선임 / 할당 추적·수정·재시험 본인", "1080p htop 근사치, 로그 미보관"],
          ["FPGA 검증 지원", "레지스터·DDR 사양 대조, trace/dump 첫 불일치 추적", "호스트 기본 선임·RTL 팀 / 단순 수정·재현 공유 본인", "내부 연산 단독 해결 아님"],
          ["Jenkins 자동화", "C 정합성 시험(새 커밋 야간·Slack), HW 비교 스크립트", "기존 서버 활용 / 목록·파이프라인·알림 구성 본인", "야간 시각 미기재, 서버 구축 제외"]
        ],
        opsTitle: "별도로 맡은 개발 머신 브링업·운영",
        opsText: "이전 관리자에게 인계받아 개발용 Linux 머신을 관리했습니다. 신규 서버 도입 시 기존 CentOS에서 Rocky Linux로 OS를 전환·설치해 사내 개발 프로그램 호환성을 확인했고, 호스트 사용자 계정과 NFS·NIS를 운영했습니다(대수·계정 수·성과 수치 미확인, 내부 호스트명·주소 비공개).",
        end: "담당 범위 밖 항목과 비공개 기준",
        limit: "하드웨어 RTL·보드 설계, 비트스트림 직접 로드, OpenCL/XRT 호스트 전체 개발, Jenkins 서버 신규 구축, 공인 규격 인증은 담당 범위가 아닙니다. 고객사명·사내 설정값·내부 코드·원본 측정 로그는 공개하지 않습니다. 당시 AI는 그럴듯한 오답이 많아 참고용으로만 사용했습니다.",
        photos: [],
        tags: ["C", "AV1", "OpenCL/XRT", "Valgrind", "Jenkins", "Rocky Linux"],
        related: "veda",
        bridge: "영상 입력·지연 관찰과 AI 검증 태도는 VEDA 카메라 프로젝트로 이어졌습니다."
      },
      koko: {
        number: "01",
        short: "꼬꼬 MK3",
        category: "Robot control",
        context: "대표 · 6명 팀 SW 팀장·전장 설계",
        title: "꼬꼬 MK3 · 국방 임무 로봇",
        period: "2023.06 ~ 2023.10",
        purpose: "조종자가 카메라 영상을 보며 로봇을 주행시키고 그리퍼로 물체를 집는 국방로봇경진대회 임무 로봇입니다.",
        role: "6명 팀(SW 4·기구 2)의 SW 팀장·전장 설계를 맡아 구동부·그리퍼·원격 조종 통합, Custom Carrier Board·Fuse Box 설계, 카메라 이름 고정을 담당했습니다.",
        split: "본인 외 SW 팀원 3명은 자율주행, OpenCV·IMU·YOLO 객체 탐지를 맡았고 기구 2명은 센서 장착과 차체 제작을 맡았습니다. 제어 코드는 주로 직접 작성했습니다(AI는 자료 검색 수준).",
        decision: "MK2 현장 합선 경험을 반영해 구동부와 제어부 전원을 분리하고 퓨즈 박스를 추가했습니다. 소켓형 캐리어 보드로 현장 배선 정비성도 높였습니다.",
        result: "대회에서 전원 문제 없이 임무를 마쳤고 팀이 최우수 국방부장관상을 수상했습니다.",
        cardCover: "board",
        cardCoverAlt: "꼬꼬 MK3용으로 직접 설계한 Teensy 4.0 캐리어 보드",
        cardCoverBadge: "Custom PCB",
        cardRole: "SW 팀장 · 구동·그리퍼 통합과 전장 설계",
        status: "전원 문제 없이 임무 완료 · 국방부장관상(팀)",
        diagramLabel: "원격 조종 및 전원 분리 구조",
        diagram: [
          { text: "조이스틱·RViz (5GHz Wi-Fi)", owner: "own", label: "직접 통합" },
          { text: "Ubuntu / ROS 2", owner: "own", label: "직접 통합" },
          { text: "ODrive 구동부", owner: "own", label: "직접 통합" },
          { text: "Teensy 4.0 micro-ROS 그리퍼", owner: "own", label: "직접 구현" },
          { text: "자율주행·YOLO 인식", owner: "team", label: "팀원" }
        ],
        steps: [
          ["조이스틱 명령을 구동부와 그리퍼까지",
           "ODrive 구동부는 ROS 2에서 제어하고, Teensy 4.0에 micro-ROS 노드를 올려 USB로 연결된 PC의 명령을 받아 그리퍼를 조작했습니다. 원격 PC에서 Wi-Fi로 조이스틱을 입력하고 RViz로 카메라 화면을 확인했습니다."],
          ["MK2 합선 이후 바꾼 전장·캐리어 보드",
           "이전 기체의 합선 사고를 계기로 배터리와 구동부 사이에 Fuse Box를 두고 제어 계통과 분리했습니다. 분산된 센서·드라이버 배선을 소켓으로 꽂아 바꿀 수 있도록 Custom Carrier Board를 직접 설계했습니다."],
          ["허브 재연결 시 카메라 경로 변동과 무선 혼선",
           "탑재 노트북의 USB-C 허브에 카메라 3대(로지텍 동일 모델 2대 포함)를 연결했는데, 허브를 뺐다 꽂으면 장치 경로가 바뀌었습니다. udev 규칙으로 고정 이름을 붙여 해결했습니다(ODrive·Teensy 경로 문제가 아님). 무선 혼선에는 5GHz 전환과 해상도·FPS 조정으로 대응했습니다."]
        ],
        end: "해결하지 못한 동작과 확인 한계",
        limit: "원격 조종 중 물체를 다 잡기 전에 다른 명령을 연달아 입력하면 그리퍼 파지가 중단되는 현상이 있었습니다. 보관 스케치에는 진행 중 명령 덮어쓰기 가능 경로가 있으나 대회 업로드본·로그가 없어 현장 원인은 미확인입니다. 동일 모델 카메라 두 대를 구분한 정확한 udev 속성도 미확보입니다.",
        photos: [
          { key: "koko", name: "꼬꼬 MK3 실물", caption: "구동부와 그리퍼, 카메라를 장착한 완성 상태입니다." },
          { key: "board", name: "캐리어 보드", caption: "Teensy 4.0과 커넥터 배선을 묶기 위해 설계한 조립 완료 보드입니다." },
          { key: "koko_chassis", name: "차체 조립", shot: "2023-09-10", caption: "양쪽 궤도 사이에 탑재 노트북과 USB-C 허브를 올린 단계입니다." },
          { key: "koko_pcb", name: "부품 장착 전 PCB", shot: "2023-10-04", caption: "Teensy 4.0 표기와 커넥터 위치를 확인할 수 있는 미실장 기판입니다." }
        ],
        video: {
          url: "https://photos.google.com/share/AF1QipMmsTQWikSgHDjni-KPug321w9uEuzP20osLtHEN9X8FlrtDKydBedrQI65frhO2Q/photo/AF1QipNU2rXVkbC8PWQpb4HNShGYWnQJQLVcTCr9ScoJ?key=aUJSXzhtdkZTMWJSNTNQbzJTWkNxN0Z3NmpqM213",
          caption: "2023-09-10 Google 포토 공유 영상 (외부 링크, 비로그인 환경 재생 미검증)"
        },
        tags: ["ROS 2", "micro-ROS", "Teensy 4.0", "ODrive", "PCB", "udev"],
        related: "led",
        bridge: "이송 장치와 센서 24개를 하나의 제어기로 묶은 다음 사례입니다."
      },
      led: {
        number: "02",
        short: "LED 검사기",
        category: "Industrial automation",
        context: "대표 · 외주 시제품 개발",
        title: "산업용 다채널 LED 검사기",
        period: "2024.04 ~ 2024.05",
        purpose: "센서를 검사 위치로 이동시켜 24채널 조도를 차례로 읽고 상위 PC에 전송하는 검사기 시제품입니다.",
        role: "중앙 제어기 선정, G-code 이송 제어, DEMUX·I²C 조도 수집, RS485 송신 코드 구현을 담당했습니다.",
        split: "제어기에서 상위 PC로 데이터를 보내는 단계까지 맡았습니다. 상위 PC의 출력·저장 프로그램은 별도로 제작하지 않았습니다.",
        decision: "3D 프린터 제어 보드에 USB로 G-code를 보내려면 USB Host 기능이 필요해, 초기 Arduino 구성의 제약을 확인하고 Raspberry Pi 4로 교체했습니다.",
        result: "24채널 측정값이 RS485를 통해 상위 PC에 도착하는 것을 확인하고 시제품을 업체에 전달했습니다.",
        cardRole: "중앙 제어기 선정 · 이송·계측·통신 구현",
        status: "상위 PC 수신 확인 · 시제품 전달",
        diagramLabel: "검사 한 주기의 데이터 흐름",
        diagram: [
          { text: "G-code 생성·USB 이송", owner: "own", label: "직접 구현" },
          { text: "DEMUX 채널 선택", owner: "own", label: "직접 구현" },
          { text: "I²C 조도 측정(24ch)", owner: "own", label: "직접 구현" },
          { text: "RS485 규칙 송신", owner: "own", label: "직접 구현" },
          { text: "상위 PC 수신", owner: "team", label: "업체 측" }
        ],
        steps: [
          ["제약 때문에 바꾼 중앙 제어기",
           "처음 구상한 Arduino 구성은 3D 프린터 보드에 USB로 G-code를 보내기 위한 USB Host 기능에 제약이 있었습니다. Raspberry Pi 4로 변경한 뒤 Python으로 이송 명령을 보냈습니다."],
          ["24채널 센서 선택과 순차 측정",
           "DEMUX로 측정할 광센서를 하나씩 선택하고 I²C로 조도 값을 읽었습니다. 이송 완료와 측정 순서를 중앙 제어기에서 차례로 실행했습니다."],
          ["업체와 맞춘 RS485 전송 확인",
           "업체와 24채널 데이터 전달 규칙을 협의해 송신 코드를 구현했고 상위 PC에 값이 도착하는지 확인했습니다."]
        ],
        end: "인계 범위와 미확인 항목",
        limit: "상위 PC의 화면 출력·저장 프로그램 제작은 범위 밖입니다. 시제품 전달 이후 업체의 최종 인수 검수 결과와 상세 패킷 로그, 초기 Arduino 모델명은 미확보 상태입니다.",
        photos: [
          { key: "led", name: "검사기 프레임", caption: "LED 검사기 시제품의 이송 프레임과 센서부입니다." },
          { key: "led_control", name: "제어부 배선", caption: "시제품 내부의 제어 보드와 배선 구성입니다." }
        ],
        video: {
          url: "https://photos.app.goo.gl/KDp1rmvA8wr6K1U27",
          caption: "2024-04-26 시제품 동작 영상 · 2분 8초 (공개 공유 승인 1건, 비로그인 재생 미검증)"
        },
        tags: ["Raspberry Pi 4", "Python", "G-code", "I²C", "RS485", "DEMUX"],
        related: "mir",
        bridge: "미르에서는 깊이 정보를 로봇팔의 목표 3D 위치로 바꿨습니다."
      },
      mir: {
        number: "03",
        short: "미르",
        category: "Sensor integration",
        context: "대표 · 시스템 통합 리드 (팀장 아님)",
        title: "미르 · 자동 소화 로봇",
        period: "2023.10 ~ 2023.11",
        purpose: "카메라가 화재를 검출하면 로봇팔이 일정 거리를 유지하며 접근해 소화액을 분사하는 자동 소화 모빌리티입니다.",
        role: "시스템 통합 리드(팀장 직책 아님)로서 3D 좌표 변환, 로봇팔 이동·거리 유지, 소화액 분사 제어, 조이스틱 원격 조작을 구현했습니다.",
        split: "소방 로봇 아이디어를 가진 다른 팀의 요청으로 협업해 국방로봇 플랫폼을 활용했습니다. YOLOv8 화재 객체 2D 인식은 팀원이 담당했습니다.",
        decision: "연산량이 큰 인식은 Ubuntu PC에서, 액추에이터 제어는 Arduino에서 나누어 처리하고 직접 정한 RS485 커스텀 패킷으로 연결했습니다.",
        result: "인식 → 좌표 변환 → 로봇팔 이동 → 분사까지 연동했고 팀이 산업통상자원부장관상과 한밭대 컨소시엄 대상을 받았습니다.",
        cardRole: "시스템 통합 · 3D 좌표 변환·분사 제어",
        status: "인식–분사 연동 · 산자부장관상(팀)",
        diagramLabel: "화재 검출에서 소화액 분사까지",
        diagram: [
          { text: "YOLOv8 화재 2D 좌표", owner: "team", label: "팀원" },
          { text: "깊이 결합·3D 좌표 변환", owner: "own", label: "직접 구현" },
          { text: "로봇팔 이동·거리 유지", owner: "own", label: "직접 구현" },
          { text: "RS485 → Arduino 분사", owner: "own", label: "직접 구현" }
        ],
        steps: [
          ["짧은 기간에 통합할 수 있었던 배경",
           "2023년 10~11월 약 두 달 동안 진행한 프로젝트입니다. 국방로봇 대회에서 쓰던 차체 플랫폼을 바탕으로 소화 장치와 로봇팔을 결합해 빠르게 시스템 통합에 집중했습니다."],
          ["2D 검출 결과를 로봇팔 3D 목표로 변환",
           "팀원이 YOLOv8으로 넘겨준 2D 좌표에 깊이 카메라의 거리 정보를 합쳐 작업용 3D 목표 위치를 계산했습니다. 설정 거리까지 이동해 유지하는 로직을 붙이고 조이스틱 원격 조작도 구현했습니다."],
          ["PC와 Arduino의 역할 분리",
           "ROS 2 Foxy가 도는 PC는 인식·좌표 계산을 맡고, Arduino가 RS485 커스텀 패킷을 받아 액추에이터와 분사를 제어하도록 분리했습니다."]
        ],
        end: "확인 범위와 한계",
        limit: "실제 연동 동작까지 확인했지만, 분사 오차·제어 지연의 정량 측정 기록이나 실패한 대안 비교 자료는 남아 있지 않습니다.",
        photos: [
          { key: "mir", name: "전체 구도", caption: "궤도형 차체 위에 소화기와 로봇팔을 배치한 미르 실물입니다." },
          { key: "mir_close", name: "연결부 근접", shot: "2023-11-04", caption: "소화기 밸브의 검은 호스가 로봇팔 안쪽으로 이어지는 모습입니다." },
          { key: "mir_model", name: "기구 모델링", caption: "차체와 로봇팔 배치를 보여 주는 모델링 이미지입니다." }
        ],
        tags: ["ROS 2 Foxy", "C++", "Python", "Arduino", "RS485", "Depth Camera"],
        related: "cart",
        bridge: "추종 카트에서는 깊이 거리로 바퀴 속도와 유실 시 정지를 제어했습니다."
      },
      tcp: {
        number: "04",
        short: "Linux TCP 제어",
        category: "System programming",
        context: "2026 · VEDA 4기 내 Linux 실습평가 개인 과제",
        title: "VEDA · Linux TCP 원격 장치 제어",
        period: "2026.06.04 ~ 2026.06.05",
        purpose: "여러 PC가 동시에 접속해도 센서값은 함께 조회하고, 실제 GPIO·I²C 장치 조작은 한 번에 한 소켓만 수행하도록 만든 C 서버·클라이언트입니다.",
        role: "1인 개인 과제로 Raspberry Pi 4 데몬 서버, Ubuntu 클라이언트, CMake 크로스 빌드와 MD5 증분 SSH 배포 스크립트까지 직접 작성했습니다.",
        split: "한화비전 VEDA 4기 교육 과정(7~9월 팀 프로젝트와 별개) 중 수행한 Linux 시스템 프로그래밍 실습평가 개인 프로젝트입니다.",
        decision: "서버는 epoll로 다중 접속을 감시하고 센서 수집 스레드와 통신 스레드를 나눴습니다. 공유 측정값과 로그 파일은 mutex로 보호하고, 동적 라이브러리(libRemoteIO.so)로 하드웨어 계층을 분리했습니다.",
        result: "다중 조회 허용, 제어권 단독 점유, 제어자 연결 종료 시 스레드 정지 및 제어권 회수 경로를 C 코드로 구현해 공개 저장소에 남겼습니다.",
        cardCoverSvg: "tcp",
        cardCoverBadge: "개인 과제 · C/Linux",
        cardRole: "1인 구현 · epoll 서버와 제어권 회수",
        status: "공개 저장소 보존 · 제어권 처리 구현",
        diagramLabel: "다중 접속·단독 제어 흐름",
        diagram: [
          { text: "PC 클라이언트 (select)", owner: "own", label: "직접 구현" },
          { text: "TCP 서버 (epoll · daemon)", owner: "own", label: "직접 구현" },
          { text: "제어권 검사 (active_client_fd)", owner: "own", label: "직접 구현" },
          { text: "dlopen libRemoteIO.so", owner: "own", label: "직접 구현" },
          { text: "wiringPi · /dev/i2c-1", owner: "own", label: "사용자 공간" }
        ],
        steps: [
          ["데몬 기동, 동적 로딩, 크로스 빌드",
           "fork()·setsid()·syslog로 데몬 프로세스를 띄우고 두 스레드(server_thread, readIO_thread)에서 dlopen으로 libRemoteIO.so를 적재했습니다. 호스트(x86_64)와 타깃(aarch64)을 CMake 툴체인으로 분리 빌드하고 MD5 비교로 바뀐 파일만 SSH 배포했습니다."],
          ["장치 제어권과 종료 처리",
           "클라이언트별 13개 SessionState로 메뉴 상태를 유지하고, 장치 조작은 active_client_fd 소유자에게만 허용했습니다."],
          ["하드웨어 제어 범위",
           "3색 LED(Soft/Hard PWM), 부저(softTone 비동기 스레드), 74LS47 7-Segment, YL-40(PCF8591, 0x48) I²C 조도·온도·가변저항·DAC 자동 모드를 사용자 공간에서 제어했습니다."]
        ],
        tableTitle: "연결 상태별 제어권 처리 (코드 기준)",
        tableHeaders: ["상황", "코드에서 확인한 처리"],
        tableRows: [
          ["두 사용자가 동시에 출력 변경 요청", "active_client_fd가 이미 있으면 다른 소켓의 제어 요청을 거절하고, 센서 조회는 계속 허용합니다."],
          ["제어 중인 접속이 종료(read() ≤ 0 / 정상 종료)", "소켓 번호 일치 여부를 확인해 제어권을 비우고 LED 효과 스레드 종료·부저 0 출력을 호출합니다."],
          ["조회만 하던 접속이 종료", "해당 세션만 정리하며 기존 제어자의 권한과 장치 출력은 그대로 유지합니다."]
        ],
        tableNote: "출처: rpi-tcp-device-control 커밋 c77deb18 기준.",
        end: "구현 계층과 한계",
        limit: "사용자 공간 wiringPi와 /dev/i2c-1 기반이므로 6월 중순 커널 빌드·GPIO 시스템 콜 실습과 계층이 다릅니다(커널 드라이버 아님). 정상 종료와 read() ≤ 0 경로는 확인됐으나, 연결만 열린 무응답 장치의 즉시 탐지나 모든 LED의 물리적 소등까지 보장하지는 않습니다.",
        photos: [],
        extraLinks: [
          { label: "GitHub 저장소 ↗", url: "https://github.com/lkj000619/rpi-tcp-device-control" },
          { label: "제어권 획득 코드 ↗", url: "https://github.com/lkj000619/rpi-tcp-device-control/blob/c77deb186f302a667e7e153377f332de6d67790e/lib/server_socket.c#L343-L354" },
          { label: "종료 처리 코드 ↗", url: "https://github.com/lkj000619/rpi-tcp-device-control/blob/c77deb186f302a667e7e153377f332de6d67790e/lib/server_socket.c#L803-L835" }
        ],
        tags: ["C", "Linux", "TCP", "epoll", "select", "pthread", "dlopen", "I²C"],
        related: "veda",
        bridge: "같은 VEDA 4기 과정에서 이어진 최종 팀 프로젝트입니다."
      },
      veda: {
        number: "05",
        short: "VEDA 자동 보정",
        category: "Camera & LiDAR",
        context: "2026 · VEDA 4기 최종 팀 프로젝트",
        title: "VEDA · 카메라와 LiDAR 자동 보정",
        period: "2026.07 ~ 2026.09",
        purpose: "같은 물체가 CCTV 영상과 1D LiDAR 스캔 점군에서 겹치도록 두 센서 사이의 외부 위치·방향 후보를 추정하는 팀 과제입니다.",
        role: "팀장으로 Qt 관제 화면 구조와 시험 조건을 설계하고, 실제 카메라로 지연·전환을 확인하며 보정 후보 채택 여부를 검토했습니다.",
        split: "모터 구현과 구동은 팀원 담당. Qt 화면·영상 경로 코드와 초기 방향 분석기 구현·실행은 AI가 맡았고, 본인은 확인할 동작을 정하고 실측으로 검증·판단했습니다.",
        decision: "단위 시험을 통과한 방향 분석기가 실제 데이터에서 기준 방향(0도 부근)을 놓쳐, 다른 AI의 검토와 실측 대조를 거쳐 해당 분석기를 제외했습니다.",
        result: "고정 환경 후보 계산과 시각화까지 확인했으나, 반복 시험과 위치 변경 시 매칭이 불안정해 전체 통합을 마치지 못했고 자동 적용을 보류했습니다.",
        cardRole: "팀장 · Qt 화면 설계 · 실물 시험 · 후보 검토",
        status: "전체 통합 미완료 · 자동 적용 보류",
        diagramLabel: "팀의 보정 후보 검토 흐름",
        diagram: [
          { text: "스캔 조건·화면 설계", owner: "lead", label: "설계·판단" },
          { text: "모터 스캔·데이터 수집", owner: "team", label: "팀원" },
          { text: "화면·영상 경로 구현", owner: "ai", label: "AI 구현" },
          { text: "분석기 검토·제외", owner: "lead", label: "직접 판단" },
          { text: "자동 적용 보류", owner: "lead", label: "팀 결정" }
        ],
        steps: [
          ["초당 100회 LiDAR 제약과 스캔 속도 선택",
           "1D LiDAR는 초당 100회 거리를 재므로 모터가 빠를수록 점 사이가 벌어집니다. 팀원과 같은 물체의 윤곽을 속도별로 Qt 화면에서 비교해 750 PPS를 선택했습니다(보정 정확도 수치가 아닌 스캔 조건)."],
          ["실제 카메라 4채널 지연 확인과 화면 전환 설계",
           "실제 카메라를 붙이자 지연이 느껴져 Wireshark로 RTSP 패킷 로그를 저장하고 AI에 분석을 요청했습니다. H.264와 H.265를 번갈아 적용했을 때 체감 지연 차이는 뚜렷하지 않았습니다. 이후 4분할은 저해상도, 1채널 확대는 고해상도로 전환하고 FFmpeg·GPU 옵션을 요청해 AI가 수정한 뒤 화면이 전보다 빠르게 따라오는 것을 관찰했습니다(개별 변경 기여도·GPU 활성화 여부는 미확인)."],
          ["단위 시험이 놓친 방향 분석기 오류",
           "AI에 구현과 시험을 맡긴 분석기가 실제 데이터에서는 0도 부근으로 쏠렸습니다. 다른 AI에 재검토를 요청하니 2D 선분 기울기와 3D 법선 방위각을 직접 비교한 오류가 드러났습니다. 실제 결과와 대조한 뒤 해당 분석기를 제외했습니다."]
        ],
        tableTitle: "코덱별 비트레이트 비교 (팀 최종 발표자료 94~95쪽 · 30 fps · 채널당)",
        tableHeaders: ["화면 용도 · 해상도", "H.264", "H.265", "해당 조건의 차이"],
        tableRows: [
          ["확대용 메인 (2592×1520)", "3.72 Mbps", "2.35 Mbps", "H.265가 1.37 Mbps 낮음"],
          ["4분할용 서브 (800×448)", "0.63 Mbps", "0.73 Mbps", "H.265가 0.10 Mbps 높음"]
        ],
        tableNote: "팀 측정값이며 개인의 최적화 성과가 아닙니다. 메인 스트림은 H.264 프로파일 2와 H.265 프로파일 3 비교이고, 해상도에 따라 결과가 반대로 나타났으며 Qt 화면 표시 지연 감소 비율과는 무관합니다.",
        end: "남은 한계와 후속 연구로 이어진 질문",
        limit: "독립적인 LiDAR–마커 기준이 부족하고 센서 위치를 바꿨을 때 매칭 결과가 흔들렸습니다. 기한 내 전체 통합을 마치지 못해 모든 후보의 자동 활성화를 보류했으며, 개인 연구(2D LiDAR 팬 캘리브레이터)에서는 표적 기반과 독립 기준 검증으로 다시 설계할 계획입니다.",
        photos: [
          { key: "veda_setup", name: "카메라·센서 모듈", caption: "실내에 설치한 카메라와 하부 센서 모듈, 배선 구성입니다." },
          { key: "veda_room", name: "설치 환경", shot: "2026-08-12", caption: "사물함 위에 고정한 실험 장치와 지지판, 배선 위치입니다." }
        ],
        github: "https://github.com/VEDA-4th-Oppenheimer/Automatic_Calibration_Part",
        tags: ["Qt", "RTSP", "Wireshark", "FFmpeg", "OpenCV", "1D LiDAR"],
        section: "lab-lidar",
        sectionTitle: "2D LiDAR 팬 캘리브레이터",
        bridge: "반복성 한계를 풀기 위해 시작한 개인 후속 연구입니다."
      },
      meter: {
        number: "06",
        short: "Desk Meter",
        category: "Embedded display",
        context: "2026 · 개인 하드웨어 · AI 협업",
        title: "Codex Desk Meter",
        period: "2026.09 ~ 진행 중",
        purpose: "작업 창을 전환하지 않고 선택한 Codex 세션의 사용량과 남은 한도를 책상 위 ESP32-S3 LCD에서 확인하는 장치입니다.",
        role: "AI가 먼저 질문하도록 해 요구사항·시험 기준을 좁히고 보드 데이터시트를 제공했습니다. 펌웨어 업로드 후 실물 화면을 직접 관찰해 결함을 찾았습니다.",
        split: "별도 Orca 역할 협업 cohort에서 AI가 PC 수집기·ESP32 C 수신기·화면 렌더러를 구현하고 수정했습니다. 정식 모델 비교 실험(5/15)과는 입력과 조건이 다릅니다.",
        decision: "화면 갱신 때 흰색 점멸을 발견했고, AI가 표시 중인 framebuffer 대신 비표시 버퍼에 그린 뒤 bounce frame 경계에서 교체하도록 수정했습니다.",
        result: "호스트 검사(PC 64·통합 27) 통과 후 35.25초 실물 관측에서 사용량·CRC VALID·화면 순환과 반복 점멸 소멸을 확인했습니다(전체 제품 판정은 미통과).",
        cardCoverBadge: "초기 LCD 사진",
        cardRole: "요구사항·시험 기준 설정과 실물 확인",
        status: "점멸 개선 실물 확인 · 장시간 시험 전",
        diagramLabel: "사용량 데이터 표시 경로",
        diagram: [
          { text: "세션 선택·수집", owner: "ai", label: "AI 구현" },
          { text: "USB 전송 (CRC)", owner: "ai", label: "AI 구현" },
          { text: "ESP32-S3 수신·검증", owner: "ai", label: "AI 구현" },
          { text: "더블 버퍼 LCD 표시", owner: "ai", label: "AI 수정" },
          { text: "실물 점멸·가독성 판정", owner: "lead", label: "직접 확인" }
        ],
        steps: [
          ["정지 사진으로 못 잡았던 흰색 점멸",
           "갱신 도중 화면이 잠깐 하얘졌지만 정지 사진으로는 잡히지 않았습니다. 원인은 현재 scan 중인 framebuffer를 직접 수정한 것이었습니다. 비표시 버퍼에 그린 뒤 SDK bounce frame 경계를 두 번 확인해 교체하도록 바꿨습니다."],
          ["큰 정수 지수부 잘림 방지",
           "예: 314238800 같은 수가 좁은 폭에서 앞 8자만 표시돼 값 규모를 오독할 수 있었습니다. 폭에 맞춰 스케일을 3→2→1로 줄이되 지수와 단위를 보존하도록 수정했습니다."],
          ["호스트 시험과 실물 관측의 구분",
           "2026-10-10 기록 기준 PC 검사 64건과 통합 검사 27건이 통과했고, 35.25초 실물 영상 표본에서 전체 숫자·CRC VALID·화면 순환·점멸 부재를 확인했습니다. 7초 첨부 영상은 상태 표시 예시입니다."]
        ],
        end: "아직 확인하지 못한 제품 기준 (product_pass=false)",
        limit: "Global 리셋 화면은 캐시 미보유로 기본값(ELAPSED UNKNOWN)으로 표시됐습니다. 실제 USB 단절·복구, 300ms/2s 지연 계측, 극값 표기, 24시간 연속 동작은 아직 검증 전입니다.",
        photos: [
          { key: "meter_actual", name: "초기 LCD 화면", shot: "2026-09-28", caption: "2026-09-28 제공 초기 사진입니다. 글로벌 리셋 기본 화면(No Global Reset Record)으로, 이후 10월 Orca 협업의 실시간 수집 결과를 증명하지 않습니다." }
        ],
        tags: ["ESP32-S3", "ESP-IDF", "ST7701 LCD", "Python", "USB"],
        section: "lab-benchmark",
        sectionTitle: "AI 에이전트 개발 비교",
        bridge: "같은 요구사항을 써서 수행한 별도 AI 모델 비교 실험입니다."
      },
      cart: {
        number: "07",
        short: "사람 추종 카트",
        category: "Mobile robotics",
        context: "2021–2022 · 전자종합설계",
        title: "사람 추종 스마트 마트 카트",
        period: "2021.12 ~ 2022.11",
        purpose: "1인 가구가 장을 볼 때 카트를 직접 끌지 않고 양손으로 물건을 고를 수 있게 사용자를 따라오는 카트입니다.",
        role: "프로젝트 기획·시스템 설계·업무 분담·브링업을 맡고, TTL-to-RS485 누리로봇 BLDC 모터 제어와 거리 기반 트래킹을 구현했습니다.",
        split: "영상처리(사람 인식·거리 측정)는 팀원이 담당했습니다. 본인은 입력받은 거리를 주행 명령으로 바꾸고 모터 구동을 연동했습니다.",
        decision: "거리에 따라 가속·감속하고, 카메라가 추종 대상을 놓치면 다시 인식할 때까지 정지 상태를 유지하도록 안전 동작을 넣었습니다.",
        result: "거리 입력과 BLDC 구동을 연동했고 팀은 2022년 12월 14일 홍익대학교 교내 종합설계 경진대회에서 대상을 받았습니다.",
        cardRole: "기획·설계 · 거리 기반 모터 제어",
        status: "구동 연동 · 교내 종합설계 대상(팀)",
        diagramLabel: "거리 기반 주행 제어 경로",
        diagram: [
          { text: "사람 인식·거리 측정", owner: "team", label: "팀원" },
          { text: "가감속·유실 정지 판단", owner: "own", label: "직접 구현" },
          { text: "TTL-to-RS485 명령", owner: "own", label: "직접 구현" },
          { text: "누리로봇 BLDC 구동", owner: "own", label: "직접 구현" }
        ],
        steps: [
          ["구동부 단독 확인 뒤 인식 연동",
           "TTL-to-RS485 컨버터로 누리로봇 BLDC 드라이버를 제어하는 노드를 먼저 동작 확인한 뒤, 팀원의 거리 출력을 연결했습니다."],
          ["대상 유실 시 정지 유지",
           "거리 구간별로 가속·감속을 결정하고 대상을 놓친 동안에는 다시 인식될 때까지 정지하도록 제어했습니다."]
        ],
        end: "확인 범위와 한계",
        limit: "8초 영상은 조립 기록입니다. 추종 거리 오차나 장애물·다중 인물 혼선 상황의 시험 로그와 주행 시연 영상은 남아 있지 않습니다.",
        photos: [
          { key: "cart_actual", name: "전면 실물", caption: "상단 노트북과 깊이 카메라를 올린 카트 실물입니다." },
          { key: "cart_side", name: "측면 구조", caption: "구동 바퀴와 제작한 차체 측면입니다." }
        ],
        tags: ["Depth Camera", "RS485", "BLDC", "종합설계"],
        related: "koko21",
        bridge: "RS485로 액추에이터를 제어한 앞선 국방로봇 사례입니다."
      },
      koko21: {
        number: "08",
        short: "꼬꼬 MK2",
        category: "Device communication",
        context: "2021 · 국방로봇경진대회",
        title: "꼬꼬 MK2 · 국방 임무 로봇",
        period: "2021.07 ~ 2021.12",
        purpose: "4자유도 로봇팔과 양쪽 플리퍼를 ROS 기반의 하나의 시스템에서 제어하려 한 두 번째 국방로봇입니다.",
        role: "로봇팔 SW 개발·시스템 통합과 누리로봇 BLDC 모터의 RS485 통신 제어를 맡았습니다.",
        split: "팀 규모와 팀원별 세부 분담은 미확보입니다. 본인이 맡은 ROS 통합과 RS485 통신 경험을 중심으로 정리했습니다.",
        decision: "개인적으로 C가 더 익숙해 통신과 기본 제어를 먼저 C로 작성해 단독 시험한 뒤, ROS 연동을 위해 C++ 노드로 이식했습니다.",
        result: "패킷 송수신과 개별 액추에이터를 시험하고 로봇팔과 플리퍼를 한 시스템으로 통합했습니다.",
        cardRole: "RS485 통신 · C→C++ ROS 노드 이식",
        status: "ROS 통합 · 현장 합선으로 임무 미수행",
        diagramLabel: "통신 시험에서 ROS 통합까지",
        diagram: [
          { text: "C 단독 RS485 시험", owner: "own", label: "직접 구현" },
          { text: "C++ ROS 노드 이식", owner: "own", label: "직접 구현" },
          { text: "로봇팔·플리퍼 통합", owner: "own", label: "참여" },
          { text: "현장 합선 → MK3 개선", owner: "lead", label: "회고 반영" }
        ],
        steps: [
          ["익숙한 언어로 먼저 확인하고 ROS로 이식",
           "처음부터 ROS 프레임워크에 붙이면 통신 문제인지 노드 문제인지 분리하기 어려웠습니다. 먼저 C로 RS485 모터 통신을 단독 시험해 확인한 뒤, ROS 환경에 맞춰 C++ 노드로 옮겼습니다."],
          ["현장 합선 실패와 다음 기체 설계",
           "대회 현장 조립 중 합선으로 회로가 손상돼 임무를 수행하지 못했습니다. 발생 지점과 세부 원인은 기록이 남지 않았지만, 이 경험이 MK3의 전원 분리와 퓨즈 박스 설계로 이어졌습니다."]
        ],
        end: "남은 기록의 한계",
        limit: "당시 소스 저장소, 세부 노드·MCU 모델명, 패킷 명세와 합선 복구 로그는 미확보입니다. 9초 복도 주행 영상은 팔과 플리퍼 장착 전 차체입니다.",
        photos: [
          { key: "koko21_actual", name: "장착 후 실물", caption: "4자유도 로봇팔과 양쪽 플리퍼를 장착한 2021 꼬꼬 실물입니다." },
          { key: "koko21_structure", name: "시스템 구성도", caption: "통신과 장치 제어를 연결한 당시 구성도입니다." }
        ],
        tags: ["C", "C++", "ROS", "RS485", "매니퓰레이터"],
        related: "koko",
        bridge: "합선 경험을 전원 분리·퓨즈 박스 설계로 해결한 후속 기체입니다."
      },
      defense19: {
        number: "09",
        short: "꼬꼬 MK1",
        category: "First robot",
        context: "2019 · 첫 국방로봇 대회",
        title: "꼬꼬 MK1 · 첫 국방 임무 로봇",
        period: "2019.06 ~ 2019.10",
        purpose: "본인과 동아리의 첫 국방로봇 대회(출품명 치킨나라피자공주)를 준비하며 로봇팔과 보드 간 통신을 구현한 프로젝트입니다.",
        role: "로봇팔 SW 설계·구현과 Arduino–Raspberry Pi 사이 I²C 통신을 담당했습니다.",
        split: "팀원들과 기능별 분리 없이 Python·C 코드를 작성해 합쳤습니다. 팀원 담당 범위와 세부 모듈 분담표는 미확보입니다.",
        decision: "프레임워크 없이 Python과 C로 직접 구성하고 두 보드를 I²C로 연결했습니다.",
        result: "2019년 10월 25일 제21회 한국지능로봇 경진대회 국방로봇 부문 3위·기획관리참모부장상(대한민국 육군 수여, 팀 수상)을 받았습니다.",
        cardRole: "로봇팔 SW · Arduino–Pi I²C 통신",
        status: "국방로봇 부문 팀 3위",
        diagramLabel: "확인된 보드 연결",
        diagram: [
          { text: "Arduino", owner: "own", label: "I²C 연결" },
          { text: "I²C 통신", owner: "own", label: "직접 구현" },
          { text: "Raspberry Pi", owner: "own", label: "I²C 연결" }
        ],
        steps: [
          ["폴링 코드 통합의 불편이 만든 전환점",
           "로직이 기능별로 나뉘지 않은 큰 코드 덩어리여서 하나를 고치면 전체 정합성을 다시 확인해야 했고, 팀원별 구현 차이로 통합에 시간이 오래 걸렸습니다. 이 불편을 줄이려 겨울방학에 Linux와 ROS를 공부해 MK2에 제안·적용했습니다."]
        ],
        end: "기록 범위와 한계",
        limit: "코드·패킷·통신 속도·등판 성공 로그는 미확보입니다. 계단 사진은 코스에 놓인 기체를 보여주며 등판 완료를 증명하지 않습니다.",
        photos: [
          { key: "koko19_actual", name: "전면 구조", caption: "흰색 로봇팔·집게와 양쪽 녹색 플리퍼를 앞에서 본 모습입니다(명찰 제외 크롭)." },
          { key: "koko19_stairs", name: "계단 코스", shot: "2019-10-06", caption: "계단 구간에 놓인 차체와 배선, 녹색 플리퍼입니다." }
        ],
        tags: ["Python", "C", "Arduino", "Raspberry Pi", "I²C"],
        related: "koko21",
        bridge: "통합 불편함을 해결하려 Linux·ROS를 도입한 다음 기체입니다."
      },
      verilog: {
        number: "10",
        short: "Verilog 핑퐁",
        category: "Digital logic",
        context: "2021 · 전자전기컴퓨터실험(1) 3인 팀",
        title: "Verilog 핑퐁 게임",
        period: "2021.05.03 ~ 2021.05.21",
        purpose: "교육용 보드에서 키패드로 하단 바를 조작해 공을 받아치고 7-Segment로 점수를 표시하는 전공 실습입니다.",
        role: "클럭 분주, 버튼·키패드 입력 처리, 10×14 LED 매트릭스와 8자리 7-Segment 출력 경로를 구현했습니다.",
        split: "3인 팀 프로젝트이며, 위 입출력·클럭 분주 로직이 본인 기여로 기록돼 있습니다.",
        decision: "초기 동작에서 공이 화면에 보이지 않아, 사람이 움직임을 확인할 수 있도록 클럭 분주 값을 조정했습니다.",
        result: "실습 보드에서 공·바 움직임과 점수 표시, 종료 시 LED 점멸을 확인했습니다.",
        cardCoverSvg: "verilog",
        cardCoverBadge: "디지털 로직 · 실습",
        cardRole: "클럭 분주 · 입출력 경로 구현",
        status: "실습 보드 게임 동작 확인",
        diagramLabel: "실습 보드 입출력 경로",
        diagram: [
          { text: "스위치·키패드", owner: "own", label: "직접 구현" },
          { text: "클럭 분주 조정", owner: "own", label: "직접 구현" },
          { text: "게임 상태 로직", owner: "team", label: "팀 공동" },
          { text: "LED·7-Segment 출력", owner: "own", label: "직접 구현" }
        ],
        steps: [
          ["공이 보이지 않던 증상과 보드 디버깅",
           "택트 스위치를 눌러 게임을 시작하고 키패드로 막대를 움직이도록 연결했습니다. 처음 보드에서는 공이 보이지 않았고, 클럭 분주를 다시 조정해 실제 보드에서 움직임과 점수를 확인했습니다."]
        ],
        end: "실습 범위와 한계",
        limit: "고급 SoC RTL 설계가 아닌 하드웨어 리터러시 근거입니다. 원본 Verilog 코드, 사용 보드·툴 모델, 합성·타이밍 분석 리포트는 미확보입니다.",
        photos: [],
        tags: ["Verilog", "클럭 분주", "LED Matrix", "7-Segment"],
        related: "bluedot",
        bridge: "하드웨어 로직과 신호 타이밍 감각은 이후 FPGA 검증 지원의 밑바탕이 됐습니다."
      },
      drone: {
        short: "어셈블리 드론",
        category: "Modular flight",
        context: "연구 · L5 가상 검증 (실물 비행 전)",
        title: "어셈블리 드론 · 모듈형 비행체",
        period: "2026.10 ~ 2026.12",
        purpose: "중앙 허브 없이 동축반전 추진 모듈을 따로 휴대하다 현장에서 1~N모듈로 무공구 조립할 수 있는 드론 구상입니다.",
        role: "배터리 외함을 연결 부재로 쓰는 구조를 스케치하고 FreeCAD에서 형상을 확인했으며, 틸트 서보를 빼는 2세대 방향을 제안했습니다.",
        split: "도구·설계안은 AI가 제안하고 본인이 선택했습니다. CAD 스크립트, 원심 FEA, 동역학 수치해석, Isaac Sim 가상 시험 및 교차 감사는 AI가 수행했습니다.",
        decision: "1세대 원통 외벽 도브테일의 조립 공차 FAIL을 확인한 뒤, 탈착식 구조형 배터리 링크(SBL)와 무서보 Swashplateless(1/rev RPM 변조) 2세대 구조로 개정했습니다.",
        result: "SBL-16in(16인치 12S1P) G1–G6 L5 가상 검증과 L6 1단계 벤치 시험대 BOM 작성을 마쳤습니다. 실물 조립·로드셀 계측·비행은 모두 검증 전입니다.",
        diagramLabel: "설계·가상 검증 세대 흐름",
        diagram: [
          { text: "구조 스케치·서보 제외 제안", owner: "lead", label: "본인 결정" },
          { text: "1세대 M6 가상 PoC", owner: "ai", label: "AI 수행" },
          { text: "2세대 v2.1·28인치 CAD", owner: "ai", label: "AI 수행" },
          { text: "SBL-16in G1–G6 L5", owner: "ai", label: "AI 수행" },
          { text: "L6 벤치·실물 비행", owner: "team", label: "검증 예정" }
        ],
        steps: [
          ["1세대 한계에서 2세대 SBL로 바꾼 이유",
           "1세대 풀 덕트 원통 모델(M6 v10_clean)은 회전 시뮬레이션을 통과했지만 형상이 비대하고 최악 공차에서 조립 간섭(FAIL)이 났습니다. FreeCAD에서 형상을 확인한 뒤 배터리 외함 자체를 수평 연결 부재로 쓰고 기계식 틸트 서보를 빼는 2세대 구조를 택했습니다."],
          ["AI 수행 가상 검증 결과 해석",
           "강체·1차 추진 모델 가정의 L5 가상 검증(Isaac Sim 6.2.0, CalculiX 2.22 등)에서 정량 실패 경계(엔코더 지연 2.0–4.0 ms, 저잔량, 각충격 240°/s)까지 찾았지만, 이는 실제 제작 강도·동축 후류·발열·풍동 안전성을 대신하지 않습니다."]
        ],
        tableTitle: "세대별 가상 검증 현황 (AI 수행 · 실물 비행 미실행)",
        tableHeaders: ["세대 · 트랙", "기준일", "가상 검증 요약", "상태"],
        tableRows: [
          ["1세대 M6 (풀 덕트)", "2026.11.27", "Isaac Sim v10_clean 회전 PoC(18초 영상). 최악 공차 조립성 FAIL 검출.", "아카이브"],
          ["2세대 v2.1 (6인치 6S)", "2026.11.30", "21700 6S1P, STEP 6종, 2·3·4모듈 시나리오 3/3 PASS.", "가상 L5"],
          ["28인치 단일 모듈", "2026.12.02", "전개·수납 도면(4.793 kg), 동역학 15건(저전압·시간 경계 관찰).", "가상 L5"],
          ["SBL-16in (16인치 12S1P)", "2026.12.04", "222솔리드, Al 7075-T6 원심 FEA SF ≥ 2.506, 35트라이얼 회복·실패경계, P50B 무풍 예측 32.62분(무탑재), 3·4모듈 합체, pytest 39 passed.", "G1–G6 L5 완료 / L6 BOM 확정"]
        ],
        tableNote: "모든 수치는 Lab-Notes의 AI 수행 가상 해석 기록이며 실물 측정값이 아닙니다. 4모듈 5링크 대각 간섭(106.8 mm³)과 상부 35° 힌지 차동 부호 확정은 후속 과제입니다.",
        end: "실물 검증 전 남은 과제 (L6)",
        limit: "전체 기체 제작 전에 추진 헤드 단품 + 로드셀 고정 시험대(T0–T5)로 1/rev 모멘트, 위상 지연(< 2.0 ms), 발열, 원심 안전을 실측해야 합니다. 적층 강도·실제 배터리/ESC 발열·실외 바람은 미검증입니다.",
        photos: [],
        tags: ["동축반전 로터", "FreeCAD", "build123d", "CalculiX", "Isaac Sim"],
        related: "koko",
        bridge: "가상 설계와 대비되는, 실제 기체 전장과 배선을 통합한 사례입니다."
      }
    };

    const featuredKeys = ["koko", "led", "mir"];
    const recentKeys = ["tcp", "veda", "meter"];
    const archiveKeys = ["cart", "koko21", "defense19", "verilog"];
    const projectOrder = [...featuredKeys, ...recentKeys, ...archiveKeys];
    const detailOrder = ["bluedot", ...projectOrder, "drone"];

    const E = value => String(value ?? "").replace(/[&<>"']/g, c => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));

    // Hydrate hero and lab preview from deduplicated photoAssets
    document.getElementById("heroPhoto").src = photoAssets.koko;
    document.getElementById("dronePreview").src = photoAssets.yaw_poster;

    function cardCoverMarkup(key, p) {
      if (p.cardCoverSvg && svgDiagrams[p.cardCoverSvg]) {
        const badge = p.cardCoverBadge ? `<span class="cover-badge">${E(p.cardCoverBadge)}</span>` : "";
        return `<div class="cover-diagram">${badge}${svgDiagrams[p.cardCoverSvg]}</div>`;
      }
      const imgKey = p.cardCover || (p.photos[0] && p.photos[0].key);
      const alt = p.cardCoverAlt || (p.photos[0] && p.photos[0].caption) || p.title;
      const fitClass = (key === "led" || key === "veda" || key === "cart" || p.cardCover === "board") ? "fit-contain" : "";
      const badge = p.cardCoverBadge ? `<span class="cover-badge">${E(p.cardCoverBadge)}</span>` : "";
      return `<img class="${fitClass}" src="${photoAssets[imgKey]}" alt="${E(alt)}" decoding="async">${badge}`;
    }

    function cardMarkup(key) {
      const p = projectData[key];
      const period = p.period.replace(" ~ ", " – ");
      const contextHtml = (key === "tcp" || key === "veda")
        ? `<span class="project-context">${E(key === "tcp" ? "VEDA 4기 내 개인 과제" : "VEDA 4기 최종 팀 과제")}</span>`
        : "";
      return `<a class="project-card" data-project="${key}" href="#project-${key}">
        <div class="project-cover">${cardCoverMarkup(key, p)}</div>
        <div class="project-body">
          <p class="project-meta"><b>${E(p.number)} · ${E(p.category)}</b><span>${E(period)}</span></p>
          ${contextHtml}
          <h3>${E(p.title)}</h3>
          <p class="project-purpose">${E(p.purpose)}</p>
          <p class="project-role">${E(p.cardRole)}</p>
          <div class="project-foot"><p>${E(p.status)}</p><span>상세 ↗</span></div>
        </div>
      </a>`;
    }

    function flowStepsHtml(items) {
      return items.map((step, idx) => {
        const cls = step.owner === "ai" ? "flow-ai" : step.owner === "team" ? "flow-team" : "flow-owned";
        const arrow = idx < items.length - 1 ? `<span class="flow-arrow" aria-hidden="true">→</span>` : "";
        return `<li class="flow-step ${cls}"><span class="step-owner">${E(step.label)}</span><span>${E(step.text)}</span></li>${arrow}`;
      }).join("");
    }

    function flowMarkup(p) {
      const groups = (p.diagrams && p.diagrams.length)
        ? p.diagrams
        : (p.diagram && p.diagram.length ? [{ steps: p.diagram }] : []);
      if (!groups.length) return "";
      const allSteps = groups.flatMap(g => g.steps);
      const hasOwn = allSteps.some(s => s.owner === "own" || s.owner === "lead");
      const hasAi = allSteps.some(s => s.owner === "ai");
      const hasTeam = allSteps.some(s => s.owner === "team");
      const legend = [
        hasOwn ? `<span><i class="lg-own"></i>본인</span>` : "",
        hasAi ? `<span><i class="lg-ai"></i>AI</span>` : "",
        hasTeam ? `<span><i class="lg-team"></i>팀원/선임/예정</span>` : ""
      ].filter(Boolean).join("");
      const body = groups.map(g => {
        const heading = g.title
          ? `<p class="flow-group-title">${E(g.title)}${g.sub ? `<span>${E(g.sub)}</span>` : ""}</p>`
          : "";
        return `<div class="flow-group">${heading}<ol class="flow-list">${flowStepsHtml(g.steps)}</ol></div>`;
      }).join("");
      const note = p.diagramNote ? `<p class="flow-note">${E(p.diagramNote)}</p>` : "";
      return `<div class="flow-panel">
        <div class="flow-head"><p>${E(p.diagramLabel)}</p><div class="flow-legend">${legend}</div></div>
        ${body}
        ${note}
      </div>`;
    }

    function tableMarkup(p) {
      if (!p.tableRows || !p.tableRows.length) return "";
      const head = p.tableHeaders.map(h => `<th>${E(h)}</th>`).join("");
      const body = p.tableRows.map(row => `<tr>${row.map((cell, ci) => {
        const nw = (/^\d{4}\.\d{2}\.\d{2}$/.test(cell) || (ci === 0 && cell.length <= 13)) ? ' class="nowrap-cell"' : "";
        return `<td${nw}>${E(cell)}</td>`;
      }).join("")}</tr>`).join("");
      const note = p.tableNote ? `<p class="table-caption">${E(p.tableNote)}</p>` : "";
      return `<section class="report-section">
        <h4>${E(p.tableTitle)}</h4>
        <div class="data-table-wrap"><table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
        ${note}
      </section>`;
    }

    function reportMarkup(key, headingId) {
      const p = projectData[key];
      const isModal = headingId === "modalProjectTitle";
      const kickerLabel = p.number ? `PROJECT ${p.number}` : key === "bluedot" ? "CAREER" : "RESEARCH";
      const period = p.period.replace(" ~ ", " – ");
      const contextPill = p.context ? `<span class="case-context-pill">${E(p.context)}</span>` : "";
      const facts = [
        ["맡은 역할", p.role, false],
        ["팀·AI 분담", p.split, false],
        [key === "defense19" ? "구현 방식" : "핵심 판단", p.decision, false],
        ["확인한 결과", p.result, true]
      ].map(([k, v, hl]) => `<div${hl ? ' class="fact-result"' : ""}><dt>${k}</dt><dd>${E(v)}</dd></div>`).join("");

      const videoLink = (isModal && p.video)
        ? `<div class="report-video-link no-print">
            <a class="btn btn-secondary" href="${E(p.video.url)}" target="_blank" rel="noopener noreferrer">외부 동작 영상 보기 ↗</a>
            <p>${E(p.video.caption)}</p>
           </div>`
        : "";

      let mediaSlot = "";
      if (isModal) {
        mediaSlot = `<div class="media-slot"></div>`;
      } else {
        const printPhotos = key === "drone"
          ? [{ key: "yaw_poster", name: "1세대 M6 회전", caption: "가상 회전 시뮬레이션" }, { key: "cad", name: "28인치 단일 모듈", caption: "전개·수납 CAD 도면" }]
          : p.photos.slice(0, 2);
        if (printPhotos.length) {
          mediaSlot = `<div class="media-block"><div class="media-grid">${printPhotos.map(img =>
            `<figure><img src="${photoAssets[img.key]}" alt="${E(img.caption)}" style="width:100%;object-fit:contain;background:#f2f0ea"><figcaption><strong>${E(img.name || "")}</strong><span class="cap-desc">${E(img.caption)}</span></figcaption></figure>`
          ).join("")}</div></div>`;
        }
      }

      const stepsHtml = p.steps.map(([h, body]) => `<section class="report-section"><h4>${E(h)}</h4><p>${E(body)}</p></section>`).join("");
      const opsHtml = p.opsTitle ? `<section class="report-section ops-box"><h4>${E(p.opsTitle)}</h4><p>${E(p.opsText)}</p></section>` : "";
      const limitHtml = `<section class="report-section limit-box"><h4>${E(p.end)}</h4><p>${E(p.limit)}</p></section>`;
      const tagsHtml = `<div class="tag-row">${p.tags.map(t => `<span>${E(t)}</span>`).join("")}</div>`;

      const links = [];
      if (p.github) links.push({ label: "프로젝트 코드 보기 ↗", url: p.github });
      if (p.extraLinks) links.push(...p.extraLinks);
      const linksHtml = (isModal && links.length)
        ? `<div class="link-row no-print">${links.map(l => `<a class="text-link" href="${E(l.url)}" target="_blank" rel="noopener noreferrer">${E(l.label)}</a>`).join("")}</div>`
        : "";

      let crossHtml = "";
      if (isModal && (p.related || p.section)) {
        const label = p.related ? projectData[p.related].short : p.sectionTitle;
        const attrs = p.related
          ? `data-project="${p.related}" href="#project-${p.related}"`
          : `data-section="${p.section}" href="#${p.section}"`;
        crossHtml = `<a class="related-link no-print" ${attrs}><span>${E(p.bridge)}</span><strong>${E(label)} →</strong></a>`;
      }

      return `<div class="case-head">
          <div class="case-kicker"><span>${kickerLabel} · ${E(period)}</span>${contextPill}</div>
          <h3 id="${headingId}">${E(p.title)}</h3>
          <p class="case-aim">${E(p.purpose)}</p>
          <dl class="case-facts">${facts}</dl>
        </div>
        ${videoLink}
        ${mediaSlot}
        ${flowMarkup(p)}
        ${stepsHtml}
        ${tableMarkup(p)}
        ${opsHtml}
        ${limitHtml}
        ${tagsHtml}
        ${linksHtml}
        ${crossHtml}`;
    }

    // Populate grids, selector, print reports
    document.getElementById("featuredGrid").innerHTML = featuredKeys.map(cardMarkup).join("");
    document.getElementById("recentGrid").innerHTML = recentKeys.map(cardMarkup).join("");
    document.getElementById("archiveGrid").innerHTML = archiveKeys.map(cardMarkup).join("");
    document.getElementById("projectGrid").innerHTML = projectOrder.map(cardMarkup).join("");
    document.getElementById("printReports").innerHTML = detailOrder.map(key =>
      `<article id="project-${key}">${reportMarkup(key, "print-title-" + key)}</article>`
    ).join("");

    const chooser = document.getElementById("case-select");
    for (const key of detailOrder) {
      const p = projectData[key];
      const prefix = p.number ? `${p.number} · ` : key === "bluedot" ? "경력 · " : "연구 · ";
      chooser.add(new Option(prefix + p.short, key));
    }

    // Lightbox & embedded media rendering
    const proofViewer = document.getElementById("proof-viewer");
    const proofImg = proofViewer.querySelector("img");
    const proofCaption = document.getElementById("proof-caption");

    function stopMedia() {
      document.querySelectorAll("#modalContent video").forEach(v => v.pause());
    }

    function createPhotoFigure(photo) {
      const fig = document.createElement("figure");
      fig.className = "still-card";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "magnify";
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-label", `${photo.name || photo.caption} 크게 보기`);
      const img = document.createElement("img");
      img.src = photoAssets[photo.key];
      img.alt = photo.caption;
      img.decoding = "async";
      btn.append(img);

      const cap = document.createElement("figcaption");
      if (photo.name) {
        const strong = document.createElement("strong");
        strong.textContent = photo.name;
        cap.append(strong);
      }
      if (photo.shot) {
        const t = document.createElement("time");
        t.dateTime = photo.shot;
        t.textContent = photo.shot.replaceAll("-", ".");
        cap.append(t);
      }
      const desc = document.createElement("span");
      desc.className = "cap-desc";
      desc.textContent = photo.caption;
      cap.append(desc);

      fig.append(btn, cap);
      btn.addEventListener("click", () => {
        stopMedia();
        proofImg.src = img.src;
        proofImg.alt = img.alt;
        proofCaption.textContent = [photo.name, photo.shot ? photo.shot.replaceAll("-", ".") : "", photo.caption].filter(Boolean).join(" · ");
        proofViewer.showModal();
      });
      return fig;
    }

    function mountModalMedia(key) {
      const slot = document.querySelector("#modalContent .media-slot");
      if (!slot) return;
      const p = projectData[key];
      const pack = mediaPacks[key];

      if (pack) {
        const block = document.createElement("section");
        block.className = "media-block no-print";
        const heading = document.createElement("h4");
        heading.className = "media-heading";
        heading.textContent = pack.title;
        const small = document.createElement("small");
        small.textContent = pack.tip;
        heading.append(small);

        const grid = document.createElement("div");
        grid.className = "media-grid " + (pack.gridClass || "");

        for (const item of pack.items) {
          if (item.clip) {
            const fig = document.createElement("figure");
            fig.className = "clip-card";
            const video = document.createElement("video");
            video.setAttribute("aria-label", `${item.name} · ${item.time}`);
            video.setAttribute("aria-describedby", `clip-cap-${item.clip}`);
            video.muted = true;
            video.defaultMuted = true;
            video.controls = true;
            video.playsInline = true;
            video.preload = "metadata";
            video.poster = photoAssets[item.clip + "_poster"];
            video.addEventListener("play", () => {
              grid.querySelectorAll("video").forEach(other => { if (other !== video) other.pause(); });
            });
            video.addEventListener("error", () => {
              const fallback = createPhotoFigure({ key: item.clip + "_poster", name: item.name + " (정지 화면)", shot: item.shot, caption: item.caption });
              if (fig.isConnected) fig.replaceWith(fallback);
            });
            video.src = localClips[item.clip];

            const cap = document.createElement("figcaption");
            cap.id = `clip-cap-${item.clip}`;
            const strong = document.createElement("strong");
            strong.textContent = item.name;
            const timeEl = document.createElement("time");
            timeEl.dateTime = "PT" + parseInt(item.time, 10) + "S";
            timeEl.textContent = (item.shot ? item.shot.replaceAll("-", ".") + " · " : "") + item.time;
            const desc = document.createElement("span");
            desc.className = "cap-desc";
            desc.textContent = item.caption;
            cap.append(strong, timeEl, desc);
            fig.append(video, cap);
            grid.append(fig);
          } else {
            grid.append(createPhotoFigure(item));
          }
        }
        block.append(heading, grid);
        slot.append(block);
      }

      if (p.photos && p.photos.length) {
        const block = document.createElement("section");
        block.className = "media-block no-print";
        const heading = document.createElement("h4");
        heading.className = "media-heading";
        const titles = {
          koko: "실물 로봇 · 캐리어 보드 · 제작 과정",
          led: "이송 프레임과 제어부",
          mir: "실물 로봇 · 연결부 근접 · 기구 모델링",
          veda: "실험 장치와 설치 환경",
          meter: "초기 실물 LCD 화면 (비교 참고)",
          cart: "완성된 카트 실물",
          koko21: "로봇팔·플리퍼 장착 후와 시스템 구성",
          defense19: "첫 기체 전면과 계단 구간"
        };
        heading.textContent = titles[key] || "관련 사진";
        const small = document.createElement("small");
        small.textContent = "사진을 누르면 크게 볼 수 있습니다.";
        heading.append(small);

        const grid = document.createElement("div");
        grid.className = "media-grid" + (p.photos.length === 3 ? " cols-3" : "");
        for (const photo of p.photos) {
          grid.append(createPhotoFigure(photo));
        }
        block.append(heading, grid);
        slot.append(block);
      }

      if (!slot.children.length) slot.remove();
    }

    // Modal state, accessible focus trap, and history navigation
    const modal = document.getElementById("projectModal");
    const modalPanel = document.getElementById("modalPanel");
    const modalContent = document.getElementById("modalContent");
    const modalPrev = document.getElementById("modalPrev");
    const modalNext = document.getElementById("modalNext");
    const modalClose = document.getElementById("modalClose");
    const pageRegions = [...document.querySelectorAll("body > header, body > main, body > footer, body > .skip-link")];
    let previousFocus = null;
    let currentKey = null;

    function updatePrevNext(key) {
      const idx = detailOrder.indexOf(key);
      modalPrev.disabled = idx <= 0;
      modalNext.disabled = idx === -1 || idx >= detailOrder.length - 1;
      modalPrev.setAttribute("aria-label", idx > 0 ? `이전 항목: ${projectData[detailOrder[idx - 1]].short}` : "이전 항목 없음");
      modalNext.setAttribute("aria-label", idx < detailOrder.length - 1 ? `다음 항목: ${projectData[detailOrder[idx + 1]].short}` : "다음 항목 없음");
    }

    function openProject(key, historyMode = "push") {
      if (!Object.prototype.hasOwnProperty.call(projectData, key)) return;
      const wasHidden = modal.hidden;
      if (wasHidden) previousFocus = document.activeElement;
      stopMedia();
      currentKey = key;
      modalContent.innerHTML = reportMarkup(key, "modalProjectTitle");
      modal.setAttribute("aria-labelledby", "modalProjectTitle");
      chooser.value = key;
      updatePrevNext(key);
      mountModalMedia(key);

      modal.hidden = false;
      modalPanel.scrollTop = 0;
      pageRegions.forEach(el => { el.inert = true; });
      document.body.style.overflow = "hidden";

      const targetHash = "#project-" + key;
      if (historyMode === "push" && location.hash !== targetHash) {
        history.pushState({ projectKey: key }, "", targetHash);
      } else if (historyMode === "replace" && location.hash !== targetHash) {
        history.replaceState({ projectKey: key }, "", targetHash);
      }
      if (wasHidden) modalClose.focus({ preventScroll: true });
    }

    function closeProject(updateHistory = true) {
      if (modal.hidden) return;
      stopMedia();
      currentKey = null;
      modal.hidden = true;
      modal.setAttribute("aria-labelledby", "modalTitleFallback");
      pageRegions.forEach(el => { el.inert = false; });
      document.body.style.overflow = "";
      if (updateHistory && location.hash.startsWith("#project-")) {
        history.replaceState(null, "", location.href.split("#")[0]);
      }
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
      previousFocus = null;
    }

    function stepProject(delta) {
      const idx = detailOrder.indexOf(currentKey);
      const next = detailOrder[idx + delta];
      if (next) openProject(next, "replace");
    }

    modalPrev.addEventListener("click", () => stepProject(-1));
    modalNext.addEventListener("click", () => stepProject(1));
    modalClose.addEventListener("click", () => closeProject(true));
    chooser.addEventListener("change", () => openProject(chooser.value, "replace"));
    document.getElementById("printBtn").addEventListener("click", () => window.print());
    document.getElementById("proofClose").addEventListener("click", () => proofViewer.close());
    proofViewer.addEventListener("click", e => { if (e.target === proofViewer) proofViewer.close(); });
    proofViewer.addEventListener("keydown", e => e.stopPropagation());

    document.addEventListener("click", event => {
      const link = event.target.closest("a[data-project], a[data-section]");
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (link.dataset.section) {
        event.preventDefault();
        closeProject(true);
        const sec = document.getElementById(link.dataset.section);
        if (sec) {
          sec.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
          sec.tabIndex = -1;
          sec.focus({ preventScroll: true });
        }
      } else {
        event.preventDefault();
        openProject(link.dataset.project, modal.hidden ? "push" : "replace");
      }
    });

    modal.addEventListener("click", event => {
      if (event.target === modal) closeProject(true);
    });

    window.addEventListener("keydown", event => {
      if (modal.hidden || proofViewer.open) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeProject(true);
        return;
      }
      if (event.key === "Tab") {
        const focusable = [...modal.querySelectorAll("a[href], button, select, video[controls], [tabindex]")]
          .filter(el => !el.disabled && el.tabIndex !== -1 && el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    function syncFromHash() {
      const key = location.hash.startsWith("#project-") ? location.hash.slice(9) : "";
      if (Object.prototype.hasOwnProperty.call(projectData, key)) {
        openProject(key, "none");
      } else if (!modal.hidden) {
        closeProject(false);
      }
    }
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    if (location.hash.startsWith("#project-")) syncFromHash();