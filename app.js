const photoAssets = {"board":"./assets/board.jpg","cad":"./assets/cad.png","cart_actual":"./assets/cart_actual.jpg","cart_poster":"./assets/cart_poster.jpg","cart_side":"./assets/cart_side.jpg","drive2":"./assets/drive2.jpg","flight_poster":"./assets/flight_poster.jpg","frame":"./assets/frame.jpg","hub":"./assets/hub.jpg","koko":"./assets/koko.jpg","koko_chassis":"./assets/koko_chassis.jpg","koko_pcb":"./assets/koko_pcb.jpg","koko19_actual":"./assets/koko19_actual.jpg","koko19_stairs":"./assets/koko19_stairs.jpg","koko21_actual":"./assets/koko21_actual.jpg","koko21_structure":"./assets/koko21_structure.jpg","led":"./assets/led.jpg","led_control":"./assets/led_control.jpg","meter_actual":"./assets/meter_actual.jpg","meter_poster":"./assets/meter_poster.jpg","mir":"./assets/mir.jpg","mir_close":"./assets/mir_close.jpg","mir_model":"./assets/mir_model.jpg","mk_poster":"./assets/mk_poster.jpg","seq":"./assets/seq.jpg","veda_room":"./assets/veda_room.jpg","veda_setup":"./assets/veda_setup.jpg","yaw_poster":"./assets/yaw_poster.jpg"};
const localClips = {"cart":"./assets/cart.mp4","flight":"./assets/flight.mp4","meter":"./assets/meter.mp4","mk":"./assets/mk.mp4","yaw":"./assets/yaw.mp4"};
const mediaPacks = {"drone":{"title":"가상 비행 영상과 설계 도면","tip":"모든 영상은 무음입니다. 사진·도면은 눌러서 확대할 수 있습니다.","gridClass":"","items":[{"clip":"yaw","name":"1세대 M6 · 수직축 회전","time":"18초","caption":"두 색의 모듈이 함께 떠올라 수직축을 중심으로 회전한 뒤 착륙합니다."},{"clip":"flight","name":"단일 모듈 가상 비행","time":"6초","caption":"가상 공간에서 단일 모듈이 떠 있는 모습입니다."},{"key":"cad","name":"별도 설계안 · 28인치 단일 모듈","caption":"프로펠러 전개·수납 모습과 내부 배터리 배치를 비교한 CAD 도면입니다(2026-12-02)."},{"key":"seq","name":"1세대 M6 · 회전 연속 장면","caption":"이륙부터 착륙까지 아홉 장면을 시간순으로 배열한 기록입니다."}]},"koko21":{"title":"차체 주행 영상과 내부 배치","tip":"복도 주행 영상은 로봇팔·플리퍼 장착 전 상태입니다.","gridClass":"is-mk2","items":[{"clip":"mk","name":"복도 주행","time":"9초","shot":"2021-11-15","caption":"로봇팔과 플리퍼를 달기 전, 궤도형 차체만 복도에서 앞뒤로 주행합니다."},{"key":"drive2","name":"차체 상부","shot":"2021-11-15","caption":"두 궤도 사이의 모터, 전원선, 제어 보드 배치입니다."}]},"cart":{"title":"조립 과정 영상과 구동부 사진","tip":"영상은 조립 기록이며 사람을 따라 주행하는 장면은 포함하지 않습니다.","gridClass":"is-cart","items":[{"clip":"cart","name":"바퀴 장착 상태","time":"8초","shot":"2022-11-06","caption":"측판과 바퀴 안쪽 축을 따라 촬영한 조립 기록입니다."},{"key":"frame","name":"측판과 바닥판","shot":"2022-11-05","caption":"측판을 세워 볼트로 고정한 단계입니다."},{"key":"hub","name":"바퀴 안쪽 연결","shot":"2022-11-06","caption":"붉은 바퀴 안쪽에 노란 부품과 검은 측판이 이어집니다."}]},"meter":{"title":"실물 LCD 연결 상태","tip":"7초 영상은 연결 상태를 보여 줍니다. 점멸을 확인한 35.25초 표본은 별도 기록입니다.","gridClass":"is-meter","items":[{"clip":"meter","name":"연결 상태 표시","time":"7초","shot":"2026-10-10","caption":"USB 연결 상태, 수신 후 경과 시간, CRC 검사 결과가 표시됩니다."}]}};
const projectData = {"bluedot":{"short":"블루닷 · AV1 인코더","context":"Odyssey · AV1 인코더 칩 설계팀 · Pro","title":"블루닷 · Video Codec Expert","period":"2025.02.17 ~ 2026.03.12","purpose":"같은 영상을 처리한 C 참조 모델과 FPGA의 출력이 일치하는지 검증하고, 차이가 생기면 처음 어긋난 연산을 찾았습니다.","role":"C 모델의 기능과 메모리 구조를 수정하고, FPGA 연동을 시험했습니다. 기존 Jenkins 서버에 두 가지 시험을 추가했습니다.","split":"선임은 알고리즘 개선안과 FPGA 제어용 호스트 프로그램을, 하드웨어팀은 보드와 RTL 설계를 맡았습니다.","decision":"10비트 영상에서 출력이 달라졌을 때 중간 기록의 파일 크기도 예상과 달랐습니다. 연산을 비교하기 전에 기록이 온전한지부터 확인했습니다.","result":"버퍼 할당과 파일 기록 크기, 중간값 복사 누락을 고쳤습니다. 처음 실패했던 10비트 시험을 다시 실행해 참조 기록과 일치하는 것을 확인했습니다.","steps":[["10비트 영상에서만 어긋난 기록","8비트 시험은 통과했지만 10비트에서는 루프 필터의 중간값을 기록하다가 메모리 접근 오류가 났습니다. 프레임이 할당되고 복사되는 경로를 따라가며 샘플당 바이트 수를 크기 계산에 반영했습니다. 영상 크기와 메모리 정렬을 점검하고 Valgrind로 수정한 코드를 확인했습니다."],["FPGA와 C 모델의 첫 차이 찾기","선임이 작성한 OpenCL/XRT 호스트에서 레지스터 설정과 DDR 입출력을 사양서와 대조했습니다. 같은 프레임의 C 처리 기록(trace)과 FPGA 출력(dump)을 단계별로 비교해 재현 조건을 RTL 담당자에게 전달했습니다. 호스트 C 코드의 간단한 오류는 보고 후 직접 수정하고 다시 시험했습니다."],["C 모델의 메모리와 화질 점검","선임이 살펴보자고 한 Lookahead에서 버퍼의 사용 시점을 추적했습니다. 구조체를 정리하고 중복 할당을 없앤 뒤 출력이 일치하는지 재시험했습니다. 보간 필터 선택 결과를 후보 평가에 반영한 뒤에는 AWCY에서 PSNR·SSIM·VMAF와 비트레이트를 비교했습니다."],["반복 시험 자동화","새 커밋이 있으면 야간에 C 모델 자체의 정합성을 확인하도록 했습니다. C 모델과 FPGA의 비트스트림 비교는 별도의 작업으로 구성하고 실패 시 알림을 받도록 했습니다."]],"end":"개발 환경 운영","limit":"개발용 Linux 서버 관리를 인계받아 CentOS에서 Rocky Linux로 옮기고 사내 프로그램의 호환성을 확인했습니다. 사용자 계정과 NFS·NIS도 관리했습니다.","photos":[],"tags":["C","AV1","OpenCL/XRT","Valgrind","Jenkins","Rocky Linux"],"related":"veda","bridge":"실제 카메라와 센서 데이터로 분석 결과를 검토한 사례입니다.","splitLabel":"팀과의 분담"},"koko":{"number":"01","short":"꼬꼬 MK3","category":"Robot control","context":"6인 팀 · SW 팀장","title":"꼬꼬 MK3 · 국방 임무 로봇","period":"2023.06 ~ 2023.10","purpose":"카메라 영상을 보며 원격으로 주행하고 그리퍼로 물체를 집는 대회용 로봇입니다.","role":"구동부와 그리퍼를 조이스틱에 연결하고, 전원 회로와 센서 배선용 캐리어 보드를 설계했습니다.","split":"SW 팀원 3명은 자율주행과 물체 인식을, 기구 팀원 2명은 차체 제작과 센서 장착을 맡았습니다.","decision":"이전 MK2에서 합선을 겪어 구동부와 제어부 전원을 분리하고 배터리와 구동부 사이에 퓨즈 박스를 넣었습니다.","result":"대회에서 전원 문제 없이 임무를 마쳤고 팀은 최우수 국방부장관상을 받았습니다.","cardCover":"board","cardCoverAlt":"꼬꼬 MK3용으로 직접 설계한 Teensy 4.0 캐리어 보드","cardCoverBadge":"Custom PCB","cardRole":"SW 팀장 · 구동·그리퍼 통합과 전장 설계","status":"전원 문제 없이 임무 완료 · 국방부장관상(팀)","diagramLabel":"원격 조종 및 전원 분리 구조","diagram":[{"text":"조이스틱·RViz (5GHz Wi-Fi)","owner":"own","label":"직접 통합"},{"text":"Ubuntu / ROS 2","owner":"own","label":"직접 통합"},{"text":"ODrive 구동부","owner":"own","label":"직접 통합"},{"text":"Teensy 4.0 micro-ROS 그리퍼","owner":"own","label":"직접 구현"},{"text":"자율주행·YOLO 인식","owner":"team","label":"팀원"}],"steps":[["카메라 세 대가 다시 연결되면","USB 허브를 뺐다 꽂으면 장치 경로가 바뀌어 같은 카메라를 계속 지정하기 어려웠습니다. udev 규칙으로 카메라마다 고정 이름을 붙이고 프로그램이 그 이름으로 영상을 읽게 했습니다. 무선 혼선에는 5GHz 대역 전환과 해상도·프레임률 조정으로 대응했습니다."],["조이스틱에서 그리퍼까지","ROS 2에서 ODrive로 주행 모터를 제어했습니다. Teensy 4.0에는 그리퍼용 micro-ROS 노드를 작성했습니다. 원격 PC에서 조이스틱 명령을 보내고 RViz로 카메라 영상을 확인할 수 있습니다."],["배선을 다시 연결하는 방법","센서와 모터 드라이버의 배선을 소켓으로 교체할 수 있도록 캐리어 보드를 설계했습니다. 팀원들과 커넥터 배치를 검토해 배선을 정리했습니다."]],"end":"남은 문제","limit":"물체를 다 잡기 전에 다른 명령을 보내면 그리퍼가 멈출 때가 있었습니다. 명령이 덮어써지는 경로를 발견했지만 현장에서 멈춘 원인은 확정하지 못했습니다.","photos":[{"key":"koko","name":"꼬꼬 MK3 실물","caption":"구동부와 그리퍼, 카메라를 장착한 완성 상태입니다."},{"key":"board","name":"캐리어 보드","caption":"Teensy 4.0과 커넥터 배선을 묶기 위해 설계한 조립 완료 보드입니다."},{"key":"koko_chassis","name":"차체 조립","shot":"2023-09-10","caption":"양쪽 궤도 사이에 탑재 노트북과 USB-C 허브를 올린 단계입니다."},{"key":"koko_pcb","name":"부품 장착 전 PCB","shot":"2023-10-04","caption":"Teensy 4.0 표기와 커넥터 위치를 확인할 수 있는 미실장 기판입니다."}],"tags":["ROS 2","micro-ROS","Teensy 4.0","ODrive","PCB","udev"],"related":"led","bridge":"LED 검사기에서는 이송 장치와 센서 24개를 한 제어기에 연결했습니다.","splitLabel":"팀과의 분담"},"led":{"number":"02","short":"LED 검사기","category":"Industrial automation","context":"산업용 시제품 · 외주 개발","title":"산업용 다채널 LED 검사기","period":"2024.04 ~ 2024.05","purpose":"센서를 검사 위치로 이동시켜 24채널 조도를 차례로 읽고 상위 PC에 전송하는 검사기 시제품입니다.","role":"중앙 제어기를 선정하고, 센서 이송부터 조도 측정과 RS485 전송까지 구현했습니다.","decision":"프린터 보드에 USB로 명령을 보내야 했습니다. 처음 구상한 Arduino 구성의 USB 호스트 제약을 확인하고 Raspberry Pi 4를 선택했습니다.","result":"24채널 측정값이 상위 PC에 도착하는 것을 확인한 뒤 시제품을 업체에 전달했습니다.","cardRole":"중앙 제어기 선정 · 이송·계측·통신 구현","status":"상위 PC 수신 확인 · 시제품 전달","diagramLabel":"검사 한 주기의 데이터 흐름","diagram":[{"text":"G-code 생성·USB 이송","owner":"own","label":"직접 구현"},{"text":"DEMUX 채널 선택","owner":"own","label":"직접 구현"},{"text":"I²C 조도 측정(24ch)","owner":"own","label":"직접 구현"},{"text":"RS485 규칙 송신","owner":"own","label":"직접 구현"},{"text":"상위 PC 수신","owner":"team","label":"업체 측"}],"steps":[["센서를 옮기고 측정하는 순서","Python에서 G-code를 만들어 USB로 3D 프린터 제어 보드에 보냈습니다. 센서가 검사 위치로 이동하면 DEMUX로 채널을 하나씩 고르고 I²C로 조도 값을 읽었습니다."],["상위 PC로 데이터 보내기","업체와 측정값을 주고받을 규칙을 정했습니다. 정해진 형식으로 데이터를 묶어 RS485로 보내고 PC에서 수신을 확인했습니다."]],"end":"인계 범위","limit":"제가 맡은 범위는 PC 수신 확인까지였습니다. PC의 저장·표시 프로그램은 담당하지 않았고 업체의 최종 검수 결과는 확인하지 못했습니다.","photos":[{"key":"led","name":"검사기 프레임","caption":"LED 검사기 시제품의 이송 프레임과 센서부입니다."},{"key":"led_control","name":"제어부 배선","caption":"시제품 내부의 제어 보드와 배선 구성입니다."}],"video":{"url":"https://photos.app.goo.gl/KDp1rmvA8wr6K1U27","caption":"시제품 동작 영상 · 2분 8초. Google 포토에서 영상 썸네일을 선택하면 재생됩니다."},"tags":["Raspberry Pi 4","Python","G-code","I²C","RS485","DEMUX"],"related":"mir","bridge":"미르에서는 깊이 정보를 로봇팔의 목표 3D 위치로 바꿨습니다."},"mir":{"number":"03","short":"미르","category":"Sensor integration","context":"팀 프로젝트 · 시스템 통합","title":"미르 · 자동 소화 로봇","period":"2023.10 ~ 2023.11","purpose":"카메라가 화재를 감지하면 로봇팔이 목표에 접근해 일정한 거리에서 소화액을 분사합니다.","role":"시스템 통합을 맡아 화재의 2D 좌표에 깊이 정보를 합쳐 로봇팔의 3D 목표 위치를 계산하고, 이동과 분사를 제어했습니다.","split":"팀원은 YOLOv8으로 영상에서 화재를 검출해 위치를 전달했습니다.","decision":"인식과 좌표 계산은 PC에 맡기고, Arduino가 로봇팔과 분사 장치를 제어하도록 나눴습니다.","result":"화재 인식부터 분사까지 연동했습니다. 팀은 산업통상자원부장관상과 한밭대학교 컨소시엄 대상을 받았습니다.","cardRole":"시스템 통합 · 3D 좌표 변환·분사 제어","status":"인식–분사 연동 · 산자부장관상(팀)","diagramLabel":"화재 검출에서 소화액 분사까지","diagram":[{"text":"YOLOv8 화재 2D 좌표","owner":"team","label":"팀원"},{"text":"깊이 결합·3D 좌표 변환","owner":"own","label":"직접 구현"},{"text":"로봇팔 이동·거리 유지","owner":"own","label":"직접 구현"},{"text":"RS485 → Arduino 분사","owner":"own","label":"직접 구현"}],"steps":[["대회용 차체에 소화 장치 연결하기","소방 로봇을 구상하던 팀과 협업하면서 기존 국방로봇의 궤도형 차체를 활용했습니다. 차체에 소화기와 로봇팔을 얹고 분사 호스를 팔 안쪽으로 연결했습니다."],["거리 유지와 분사 제어","ROS 2에서 목표 위치를 계산하고 설정 거리까지 팔을 움직였습니다. 직접 정한 RS485 패킷 형식으로 Arduino에 제어 명령을 보냈고, 조이스틱 원격 조작도 구현했습니다."]],"end":"실물 확인 범위","limit":"이동과 분사 동작을 확인했습니다. 목표 지점과의 오차와 제어 지연은 정량 측정 기록이 없습니다.","photos":[{"key":"mir","name":"전체 구도","caption":"궤도형 차체 위에 소화기와 로봇팔을 배치한 미르 실물입니다."},{"key":"mir_close","name":"연결부 근접","shot":"2023-11-04","caption":"소화기 밸브의 검은 호스가 로봇팔 안쪽으로 이어지는 모습입니다."},{"key":"mir_model","name":"기구 모델링","caption":"차체와 로봇팔 배치를 보여 주는 모델링 이미지입니다."}],"tags":["ROS 2 Foxy","C++","Python","Arduino","RS485","Depth Camera"],"related":"cart","bridge":"추종 카트에서는 사람과의 거리를 모터 속도로 바꿨습니다.","splitLabel":"팀과의 분담"},"tcp":{"number":"04","short":"Linux TCP 제어","category":"System programming","context":"VEDA 4기 · Linux 개인 과제","title":"VEDA · Linux TCP 원격 장치 제어","period":"2026.06.04 ~ 2026.06.05","purpose":"여러 PC에서 센서값을 함께 보면서도 한 번에 한 사람만 장치를 조작할 수 있게 만든 TCP 서버와 클라이언트입니다.","role":"C로 Raspberry Pi 4 서버와 Ubuntu 클라이언트를 개발하고 빌드와 배포를 자동화했습니다.","decision":"접속할 때마다 소켓을 구분하고 현재 제어 중인 소켓을 따로 기록했습니다. 연결이 끊기면 제어자였는지부터 확인합니다.","result":"조회자가 나가면 기존 동작을 유지합니다. 제어자의 연결 종료를 감지하면 LED 효과 스레드와 부저를 멈추고 제어권을 회수하도록 구현했습니다.","cardCoverSvg":"tcp","cardCoverBadge":"개인 과제 · C/Linux","cardRole":"1인 구현 · epoll 서버와 제어권 회수","status":"제어권 회수 구현 · C 소스 공개","diagramLabel":"다중 접속·단독 제어 흐름","diagram":[{"text":"PC 클라이언트 (select)","owner":"own","label":"직접 구현"},{"text":"TCP 서버 (epoll · daemon)","owner":"own","label":"직접 구현"},{"text":"제어권 검사 (active_client_fd)","owner":"own","label":"직접 구현"},{"text":"dlopen libRemoteIO.so","owner":"own","label":"직접 구현"},{"text":"wiringPi · /dev/i2c-1","owner":"own","label":"사용자 공간"}],"steps":[["여러 연결을 처리하는 서버","epoll로 접속을 감시하고 센서 수집과 소켓 통신을 별도 스레드로 나눴습니다. 공유 측정값과 로그 파일은 뮤텍스로 보호하고, 장치 제어 함수는 동적 라이브러리로 분리했습니다."],["실물 장치와 배포","LED 밝기와 부저, 7세그먼트를 제어하고 I²C로 센서값을 읽었습니다. CMake에서 호스트와 보드용 빌드를 분리하고 SSH로 바뀐 파일만 전송하는 스크립트를 작성했습니다."]],"tableTitle":"연결에 따른 동작","tableHeaders":["연결 상태","서버의 처리"],"tableRows":[["다른 PC가 조작을 요청할 때","제어 중인 소켓이 있으면 새 조작 요청을 거절하고 센서 조회만 허용합니다."],["제어자가 나갈 때","현재 제어 소켓 번호를 확인하고 제어권을 반납합니다. LED 효과 종료와 부저 정지 함수를 호출합니다."],["조회자가 나갈 때","해당 접속만 정리하고 제어권과 출력을 유지합니다."]],"tableNote":"공개 소스의 제어권 획득과 연결 종료 처리에서 확인한 동작입니다.","end":"연결 종료를 감지하는 조건","limit":"정상 종료나 읽기 오류를 감지했을 때 동작합니다. 연결은 열려 있지만 응답이 없는 경우의 감지 시간과 모든 LED의 물리적 소등은 확인하지 않았습니다.","photos":[],"extraLinks":[{"label":"GitHub 저장소 ↗","url":"https://github.com/lkj000619/rpi-tcp-device-control"},{"label":"제어권 획득 코드 ↗","url":"https://github.com/lkj000619/rpi-tcp-device-control/blob/c77deb186f302a667e7e153377f332de6d67790e/lib/server_socket.c#L343-L354"},{"label":"종료 처리 코드 ↗","url":"https://github.com/lkj000619/rpi-tcp-device-control/blob/c77deb186f302a667e7e153377f332de6d67790e/lib/server_socket.c#L803-L835"}],"tags":["C","Linux","TCP","epoll","select","pthread","dlopen","I²C"],"related":"veda","bridge":"같은 VEDA 4기 과정에서 이어진 최종 팀 프로젝트입니다."},"veda":{"number":"05","short":"VEDA 자동 보정","category":"Camera & LiDAR","context":"VEDA 4기 · 최종 팀 프로젝트","title":"VEDA · 카메라와 LiDAR 자동 보정","period":"2026.07 ~ 2026.09","purpose":"카메라 영상과 LiDAR 점군에서 같은 물체가 겹치도록 두 센서 사이의 위치와 방향을 추정하는 팀 과제입니다.","role":"팀장으로 Qt 관제 화면과 시험 조건을 설계했습니다. 실제 카메라로 화면 전환과 지연을 확인하고 보정 후보를 검토했습니다.","split":"팀원이 모터를 구동했고 AI가 관제 화면과 영상 처리 코드, 초기 방향 분석기를 구현했습니다.","decision":"단위 시험을 통과한 분석기가 실제 데이터에서는 기준 방향을 놓쳤습니다. 추정값이 0도 부근에 몰려 계산을 다시 검토하고 분석기를 제외했습니다.","result":"고정된 환경에서 보정 후보를 계산하고 시각화했습니다. 재시험 때마다 매칭 결과가 달라 전체 통합을 마치지 못했고 팀은 자동 적용을 보류했습니다.","cardRole":"팀장 · Qt 화면 설계 · 실물 시험 · 후보 검토","status":"전체 통합 미완료 · 자동 적용 보류","diagramLabel":"팀의 보정 후보 검토 흐름","diagram":[{"text":"스캔 조건·화면 설계","owner":"lead","label":"설계·판단"},{"text":"모터 스캔·데이터 수집","owner":"team","label":"팀원"},{"text":"화면·영상 경로 구현","owner":"ai","label":"AI 구현"},{"text":"분석기 검토·제외","owner":"lead","label":"직접 판단"},{"text":"자동 적용 보류","owner":"team","label":"팀 결정"}],"steps":[["두 각도가 가리키는 방향","다른 AI에 독립 검토를 요청했습니다. 영상 속 2D 선분의 기울기와 3D 표면 법선의 방위각을 직접 비교하는 오류를 찾았습니다. 제가 계산의 의미와 실제 결과를 대조해 해당 분석기를 제외했습니다."],["같은 물체의 윤곽으로 스캔 속도 정하기","1D LiDAR는 초당 100회 거리를 측정하기 때문에 모터가 빠를수록 측정점 사이가 벌어집니다. 모터 담당 팀원과 같은 물체의 윤곽을 속도별로 비교해 750 PPS를 선택했습니다."],["네 채널을 볼 때와 한 채널을 확대할 때","제가 Wireshark로 수집한 RTSP 패킷을 AI가 분석했습니다. H.264와 H.265의 비트레이트 차이는 해상도에 따라 방향이 달랐고 화면 지연은 체감 차이가 작았습니다. 네 화면은 저해상도, 확대 화면은 고해상도로 바꾸도록 설계했습니다. AI가 영상 경로도 함께 수정한 뒤 화면 반응이 빨라졌지만 각 변경의 효과는 분리해 측정하지 못했습니다."]],"end":"자동 적용을 보류한 이유","limit":"분석기를 제외한 뒤에도 비슷한 보정 후보가 남았고, 오차를 따로 측정할 기준이 부족했습니다. 후속 개인 연구에서는 표적을 사용해 보정하고 독립된 기준으로 검증할 계획입니다.","photos":[{"key":"veda_setup","name":"카메라·센서 모듈","caption":"실내에 설치한 카메라와 하부 센서 모듈, 배선 구성입니다."},{"key":"veda_room","name":"설치 환경","shot":"2026-08-12","caption":"사물함 위에 고정한 실험 장치와 지지판, 배선 위치입니다."}],"github":"https://github.com/VEDA-4th-Oppenheimer/Automatic_Calibration_Part","tags":["Qt","RTSP","Wireshark","FFmpeg","OpenCV","1D LiDAR"],"section":"lab-lidar","sectionTitle":"2D LiDAR 팬 캘리브레이터","bridge":"보정값을 독립적으로 검증하기 위해 준비하는 개인 연구입니다."},"meter":{"number":"06","short":"Desk Meter","category":"Embedded display","context":"개인 프로젝트 · AI 협업","title":"Codex Desk Meter","period":"2026.09 ~ 진행 중","purpose":"작업 창을 전환하지 않고 선택한 Codex 세션의 사용량과 남은 한도를 책상 위 ESP32-S3 LCD에서 확인하는 장치입니다.","role":"표시할 정보와 시험 기준을 정하고 보드 자료를 제공했습니다. 펌웨어를 올린 뒤 LCD를 보면서 갱신할 때마다 흰색으로 깜빡이는 현상을 발견했습니다.","split":"AI가 PC 수집기, ESP32-S3 펌웨어와 화면을 구현하고 버퍼 처리와 숫자 표시를 수정했습니다.","decision":"정지 사진에서는 점멸이 보이지 않아 숫자가 바뀌는 순간을 영상으로 확인했습니다. AI가 표시 중인 화면을 유지하고 다른 버퍼에 다음 화면을 그리도록 바꿨습니다.","result":"수정 후 35.25초 동안 실물 화면에서 사용량과 수신 상태가 갱신됐고 흰색 점멸은 반복되지 않았습니다.","cardCoverBadge":"초기 LCD 사진","cardRole":"요구사항·시험 기준 설정과 실물 확인","status":"점멸 개선 실물 확인 · 장시간 시험 전","diagramLabel":"사용량 데이터 표시 경로","diagram":[{"text":"세션 선택·수집","owner":"ai","label":"AI 구현"},{"text":"USB 전송 (CRC)","owner":"ai","label":"AI 구현"},{"text":"ESP32-S3 수신·검증","owner":"ai","label":"AI 구현"},{"text":"더블 버퍼 LCD 표시","owner":"ai","label":"AI 수정"},{"text":"실물 점멸·가독성 판정","owner":"lead","label":"직접 확인"}],"steps":[["숫자가 바뀌는 순간","화면에 표시하는 버퍼를 직접 수정할 때 점멸이 재현됐습니다. AI가 두 버퍼를 화면 갱신 시점에 맞춰 교체하고, 긴 숫자는 지수와 단위가 잘리지 않도록 크기를 조절했습니다."],["소프트웨어 시험과 보드 확인","PC 검사 64건과 통합 검사 27건이 통과했습니다. 실물에서는 USB 수신, CRC 검사 결과와 화면 순환을 확인했습니다."]],"end":"검증이 남은 동작","limit":"전체 한도 초기화 시각은 캐시가 없어 기본값이 표시됐습니다. 실제 USB 단절 후 복구, 표시 지연과 24시간 연속 동작 시험이 남아 있습니다.","photos":[{"key":"meter_actual","name":"초기 LCD 화면","shot":"2026-09-28","caption":"초기에는 전체 한도 초기화 시각을 불러오지 못해 기본 화면이 보였습니다."}],"tags":["ESP32-S3","ESP-IDF","ST7701 LCD","Python","USB"],"section":"lab-benchmark","sectionTitle":"AI 에이전트 개발 비교","bridge":"같은 제품 요구사항으로 AI 모델을 비교한 별도 실험입니다.","splitLabel":"AI가 맡은 작업"},"cart":{"number":"07","short":"사람 추종 카트","category":"Mobile robotics","context":"전자종합설계 · 팀 프로젝트","title":"사람 추종 스마트 마트 카트","period":"2021.12 ~ 2022.11","purpose":"1인 가구가 장을 볼 때 카트를 직접 끌지 않고 양손으로 물건을 고를 수 있게 사용자를 따라오는 카트입니다.","role":"프로젝트를 기획하고 역할을 나눴습니다. 초기 구동과 거리 기반 모터 제어를 구현했습니다.","split":"팀원은 깊이 카메라로 사람을 찾고 거리를 측정했습니다.","decision":"대상이 보일 때만 거리에 따라 속도를 조절하도록 했습니다. 놓치면 대상을 다시 인식할 때까지 카트를 멈췄습니다.","result":"거리 입력과 BLDC 모터 구동을 연동했습니다. 팀은 2022년 12월 교내 종합설계 경진대회에서 대상을 받았습니다.","cardRole":"기획·설계 · 거리 기반 모터 제어","status":"구동 연동 · 교내 종합설계 대상(팀)","diagramLabel":"거리 기반 주행 제어 경로","diagram":[{"text":"사람 인식·거리 측정","owner":"team","label":"팀원"},{"text":"가감속·유실 정지 판단","owner":"own","label":"직접 구현"},{"text":"TTL-to-RS485 명령","owner":"own","label":"직접 구현"},{"text":"누리로봇 BLDC 구동","owner":"own","label":"직접 구현"}],"steps":[["카메라 입력을 주행 명령으로 바꾸기","TTL–RS485 컨버터를 통해 BLDC 모터 드라이버에 명령을 보내는 노드를 작성했습니다. 모터 구동을 먼저 확인한 뒤 팀원이 전달한 거리값을 구간별 가속과 감속 명령으로 바꿨습니다."]],"end":"시험 범위","limit":"추종 거리의 오차와 장애물이나 여러 사람이 있는 상황의 대응 성능은 확인할 시험 기록이 없습니다.","photos":[{"key":"cart_actual","name":"전면 실물","caption":"상단 노트북과 깊이 카메라를 올린 카트 실물입니다."},{"key":"cart_side","name":"측면 구조","caption":"구동 바퀴와 제작한 차체 측면입니다."}],"tags":["Depth Camera","RS485","BLDC","종합설계"],"related":"koko21","bridge":"RS485로 액추에이터를 제어한 앞선 국방로봇 사례입니다.","splitLabel":"팀과의 분담"},"koko21":{"number":"08","short":"꼬꼬 MK2","category":"Device communication","context":"2021 · 국방로봇경진대회","title":"꼬꼬 MK2 · 국방 임무 로봇","period":"2021.07 ~ 2021.12","purpose":"로봇팔로 물체를 다루고 양쪽 플리퍼를 조작할 수 있도록 여러 장치를 ROS에 통합한 두 번째 대회용 로봇입니다.","role":"Linux에서 RS485 통신과 로봇팔·플리퍼의 액추에이터 제어를 구현했습니다.","decision":"통신 문제를 따로 확인할 수 있도록 먼저 C로 패킷 송수신을 시험했습니다. 장치가 움직이는 것을 확인한 다음 C++ ROS 노드로 옮겼습니다.","result":"로봇팔과 플리퍼를 한 시스템에서 제어했습니다. 현장 조립 중 합선으로 회로가 손상돼 대회 임무는 수행하지 못했습니다.","cardRole":"RS485 통신 · C→C++ ROS 노드 이식","status":"ROS 통합 · 현장 합선으로 임무 미수행","diagramLabel":"통신 시험에서 ROS 통합까지","diagram":[{"text":"C 단독 RS485 시험","owner":"own","label":"직접 구현"},{"text":"C++ ROS 노드 이식","owner":"own","label":"직접 구현"},{"text":"로봇팔·플리퍼 통합","owner":"own","label":"참여"},{"text":"현장 합선 → MK3 개선","owner":"lead","label":"회고 반영"}],"steps":[["장치부터 하나씩 시험하기","Linux termios로 USB–RS485 포트를 설정했습니다. 각각의 액추에이터가 명령에 반응하는지 단독 프로그램으로 확인하고 그 코드를 ROS 노드로 옮겼습니다."]],"end":"다음 기체에서 바꾼 부분","limit":"MK3에서는 구동부와 제어부의 전원을 나누고 보호용 퓨즈 박스를 추가했습니다.","photos":[{"key":"koko21_actual","name":"장착 후 실물","caption":"4자유도 로봇팔과 양쪽 플리퍼를 장착한 2021 꼬꼬 실물입니다."},{"key":"koko21_structure","name":"시스템 구성도","caption":"통신과 장치 제어를 연결한 당시 구성도입니다."}],"tags":["C","C++","ROS","RS485","매니퓰레이터"],"related":"koko","bridge":"전원 보호 설계를 적용한 후속 기체입니다."},"defense19":{"number":"09","short":"꼬꼬 MK1","category":"First robot","context":"로봇 동아리 · 첫 대회","title":"꼬꼬 MK1 · 첫 국방 임무 로봇","period":"2019.06 ~ 2019.10","purpose":"동아리의 첫 국방로봇 대회에서 물체를 다루는 로봇팔을 제어하고 두 보드 사이에 명령을 주고받도록 했습니다.","role":"로봇팔 소프트웨어를 설계하고 Arduino와 Raspberry Pi 사이의 I²C 통신을 구현했습니다.","decision":"각 장치의 상태를 반복해서 읽는 방식으로 Python과 C 프로그램을 작성했습니다.","result":"팀이 한국지능로봇 경진대회 국방로봇 부문 3위에 올라 기획관리참모부장상을 받았습니다.","cardRole":"로봇팔 SW · Arduino–Pi I²C 통신","status":"국방로봇 부문 팀 3위","diagramLabel":"확인된 보드 연결","diagram":[{"text":"Arduino","owner":"own","label":"I²C 연결"},{"text":"I²C 통신","owner":"own","label":"직접 구현"},{"text":"Raspberry Pi","owner":"own","label":"I²C 연결"}],"steps":[["다음 로봇에 ROS를 제안한 이유","팀원들이 만든 코드를 합친 뒤 작은 기능 하나를 고쳐도 전체 동작을 다시 확인해야 했습니다. 기능을 나누어 개발할 방법을 찾으려고 겨울방학에 Linux와 ROS를 공부하고 다음 기체에 적용했습니다."]],"photos":[{"key":"koko19_actual","name":"전면 구조","caption":"로봇팔과 집게 양쪽에 녹색 플리퍼를 장착했습니다."},{"key":"koko19_stairs","name":"계단 코스","shot":"2019-10-06","caption":"대회 계단 구간에 놓인 차체와 배선입니다."}],"tags":["Python","C","Arduino","Raspberry Pi","I²C"],"related":"koko21","bridge":"다음 기체에서는 장치 제어 코드를 C++ ROS 노드로 옮겼습니다."},"verilog":{"number":"10","short":"Verilog 핑퐁","category":"Digital logic","context":"전공 실습 · 3인 팀","title":"Verilog 핑퐁 게임","period":"2021.05.03 ~ 2021.05.21","purpose":"키패드로 막대를 움직여 공을 받아치면 교육용 보드에 점수가 표시되는 게임입니다.","role":"클럭 분주, 버튼과 키패드 입력, LED 매트릭스와 7세그먼트 출력을 구현했습니다.","decision":"처음에는 화면에 공이 보이지 않았습니다. 눈으로 공의 움직임을 따라갈 수 있도록 클럭 분주 값을 조정했습니다.","result":"보드에서 공과 막대가 움직이고 점수가 표시되는 것을 확인했습니다. 게임이 끝나면 LED가 깜빡입니다.","cardCoverSvg":"verilog","cardCoverBadge":"디지털 로직 · 실습","cardRole":"클럭 분주 · 입출력 경로 구현","status":"실습 보드 게임 동작 확인","diagramLabel":"실습 보드 입출력 경로","diagram":[{"text":"스위치·키패드","owner":"own","label":"직접 구현"},{"text":"클럭 분주 조정","owner":"own","label":"직접 구현"},{"text":"게임 상태 로직","owner":"team","label":"팀 공동"},{"text":"LED·7-Segment 출력","owner":"own","label":"직접 구현"}],"steps":[["입력과 출력을 연결한 방법","택트 스위치로 게임을 시작하고 키패드로 막대를 움직입니다. 게임 화면은 10×14 LED 매트릭스에, 점수는 8자리 7세그먼트에 표시했습니다."]],"photos":[],"tags":["Verilog","클럭 분주","LED Matrix","7-Segment"],"related":"meter","bridge":"실물 보드에서 화면 갱신 문제를 확인한 또 다른 작업입니다."},"drone":{"short":"어셈블리 드론","category":"Modular flight","context":"개인 연구 · 가상 시험 단계","title":"어셈블리 드론 · 모듈형 비행체","period":"2026.10 ~ 2026.12","purpose":"추진 모듈을 따로 운반하다가 현장에서 필요한 수만큼 조립해 쓸 수 있는 드론을 구상했습니다.","role":"배터리 외함으로 모듈을 잇는 구조를 스케치하고 FreeCAD에서 형상을 검토했습니다. 기울임용 서보를 빼는 방향도 제안했습니다.","split":"제가 선택한 구조를 바탕으로 AI가 CAD 모델을 만들고 강도 계산, 동역학 해석과 Isaac Sim 가상 비행을 수행했습니다.","decision":"1세대에서는 부품 치수가 허용 범위 끝에 있을 때 외벽끼리 간섭했습니다. 2세대에서는 탈착식 배터리 외함을 모듈 사이의 연결 부재로 바꿨습니다.","result":"16인치 모듈의 가상 시험에서 자세를 회복하지 못하는 지연 조건을 찾고, 추진부 시험대에 필요한 부품을 정리했습니다. 아직 실물을 제작하거나 비행하지 않았습니다.","diagramLabel":"구조 제안부터 실물 시험 준비까지","diagram":[{"text":"구조 스케치·서보 제외 제안","owner":"lead","label":"본인 결정"},{"text":"1세대 M6 가상 이륙·회전","owner":"ai","label":"AI 수행"},{"text":"28인치 전개·수납 설계","owner":"ai","label":"AI 수행"},{"text":"16인치 자세 회복 시험","owner":"ai","label":"AI 수행"},{"text":"추진부 시험대와 실물 검증","owner":"plan","label":"검증 예정"}],"steps":[["시뮬레이션에서 확인한 한계","16인치 모듈의 자세 회복 시험에서 센서 지연, 배터리 잔량과 외부 충격의 영향을 살폈습니다. 실제 소재의 강도와 발열, 프로펠러가 만드는 공기 흐름까지 확인하려면 실물 시험이 필요합니다."]],"tableTitle":"모듈별 설계와 가상 시험 기록","tableHeaders":["구성","기록일","확인한 내용"],"tableRows":[["1세대 M6","2026.11.27","가상 이륙과 수직축 회전을 확인했습니다. 부품 공차를 적용한 조립 검토에서는 간섭이 생겼습니다."],["2세대 6인치","2026.11.30","모델 6종을 검토했고, 2·3·4개 모듈을 조합한 세 가지 가상 시나리오가 기준을 통과했습니다."],["28인치 설계안","2026.12.02","단일 모듈의 전개·수납 배치와 저전압 조건을 검토했습니다."],["16인치 설계안","2026.12.04","가상 시험 35회로 자세 회복과 실패 조건을 살폈습니다. 추진부 단품 시험대의 부품 목록을 작성했습니다."]],"tableNote":"가상 시험은 AI가 수행했습니다. 영상과 도면은 서로 다른 설계 단계를 보여 줍니다.","end":"실물 제작 전 다음 단계","limit":"추진부를 시험대에 고정해 제어 지연, 발열과 하중을 측정할 계획입니다. 실제 비행 시간과 안정성은 아직 확인하지 못했습니다.","photos":[],"tags":["동축반전 로터","FreeCAD","build123d","CalculiX","Isaac Sim"],"related":"koko","bridge":"전원과 배선 설계를 실제 기체에 적용한 사례입니다.","splitLabel":"AI가 맡은 작업","foldTable":true}};
const featuredKeys = ["koko","led","mir"];
const recentKeys = ["tcp","veda","meter"];
const archiveKeys = ["cart","koko21","defense19","verilog"];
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

const projectOrder = [...featuredKeys, ...recentKeys, ...archiveKeys];
const detailOrder = ["bluedot", ...projectOrder, "drone"];

const E = value => String(value ?? "").replace(/[&<>"']/g, c => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

// Hydrate hero and lab preview from deduplicated photoAssets
for (const [id, key] of [["heroPhoto", "koko"], ["dronePreview", "yaw_poster"]]) {
  const image = document.getElementById(id);
  if (!image.hasAttribute("src")) image.src = photoAssets[key];
}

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
  const owners = { ai: "flow-ai", team: "flow-team", plan: "flow-plan", own: "flow-owned", lead: "flow-owned" };
  return items.map(step => {
    const cls = owners[step.owner];
    return `<li class="flow-step ${cls}"><span class="step-owner">${E(step.label)}</span><span>${E(step.text)}</span></li>`;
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
    hasTeam ? '<span><i class="lg-team"></i>팀·협업</span>' : "",
    allSteps.some(s => s.owner === "plan") ? '<span><i class="lg-plan"></i>예정</span>' : ""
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

function tableMarkup(p, isModal) {
  if (!p.tableRows?.length) return "";
  const head = p.tableHeaders.map(h => `<th scope="col">${E(h)}</th>`).join("");
  const body = p.tableRows.map(row => `<tr>${row.map((cell, i) =>
    `<td data-label="${E(p.tableHeaders[i])}">${E(cell)}</td>`
  ).join("")}</tr>`).join("");
  const note = p.tableNote ? `<p class="table-caption">${E(p.tableNote)}</p>` : "";
  const data = `<div class="data-table-wrap"><table class="data-table" aria-label="${E(p.tableTitle)}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>${note}`;
  if (isModal && p.foldTable) {
    return `<details class="disclosure trial-table"><summary>${E(p.tableTitle)}</summary>
      <div class="disclosure-content">${data}</div></details>`;
  }
  return `<section class="report-section"><h4>${E(p.tableTitle)}</h4>${data}</section>`;
}

function reportMarkup(key, headingId) {
  const p = projectData[key];
  const isModal = headingId === "modalProjectTitle";
  const kickerLabel = p.number ? `PROJECT ${p.number}` : key === "bluedot" ? "CAREER" : "RESEARCH";
  const period = p.period.replace(" ~ ", " – ");
  const contextPill = p.context ? `<span class="case-context-pill">${E(p.context)}</span>` : "";
  const facts = [
    ["맡은 역할", p.role, false],
    [p.splitLabel || "팀과 AI의 역할", p.split, false],
    [key === "defense19" ? "구현 방식" : "핵심 판단", p.decision, false],
    ["확인한 결과", p.result, true]
  ].filter(([, value]) => value).map(([k, v, hl]) => `<div${hl ? ' class="fact-result"' : ""}><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join("");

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
  const limitHtml = p.limit ? `<section class="report-section limit-box"><h4>${E(p.end)}</h4><p>${E(p.limit)}</p></section>` : "";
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
    ${tableMarkup(p, isModal)}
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
let originHash = "";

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
  if (wasHidden) {
    previousFocus = document.activeElement;
    originHash = location.hash.startsWith("#project-") ? (history.state?.originHash || "") : location.hash;
  }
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
    history.pushState({ projectKey: key, originHash }, "", targetHash);
  } else if (historyMode === "replace" && location.hash !== targetHash) {
    history.replaceState({ projectKey: key, originHash }, "", targetHash);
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
    history.replaceState(null, "", location.href.split("#")[0] + originHash);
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
    closeProject(false);
    const sec = document.getElementById(link.dataset.section);
    if (sec) {
      history.replaceState(null, "", "#" + sec.id);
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
    const focusable = [...modal.querySelectorAll("a[href], button, summary, select, video[controls], [tabindex]")]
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

if (location.hash.startsWith("#project-")) syncFromHash();
