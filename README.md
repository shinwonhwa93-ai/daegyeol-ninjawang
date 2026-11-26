# 대결 닌자냥 (6×6 타일 2D 스텔스 액션 · 고양이 닌자 모바일 게임)

Flutter 기반으로 Android(Google Play)와 iOS(App Store) 모두 빌드할 수 있도록 구성된 6×6 턴제 숨바꼭질·전투 고양이 닌자 게임 프로젝트입니다.

## 바로 미리보기 & 25종 캐릭터 산출물

- **[preview/index.html](preview/index.html)**: 브라우저에서 6×6 천수각 게임과 **25종 고양이 닌자 수호령 족자 도감**을 바로 체험할 수 있습니다.
- **[characters_25.json](characters_25.json)**: 25종 고양이 닌자 등급·배경색·컨셉·2D 비주얼 가이드 데이터.
- **[sprite_prompts_25.md](sprite_prompts_25.md)**: 25종 전체 AI 2D 이미지 생성 프롬프트 목록.
- **[설계서.md](설계서.md)**: 전체 턴 흐름도, 아이템 10종 규칙 매트릭스, 메시지 규격 설계서.

## 프로젝트 구조

```text
대결 닌자왕/
├── 설계서.md                      # 게임 규칙, 흐름도, 아이템 매트릭스 설계서
├── preview/
│   └── index.html                # 브라우저 실시간 모바일 미리보기 & 디버그 모니터
├── pubspec.yaml                  # Flutter 패키지 및 프로젝트 설정
├── analysis_options.yaml         # Dart/Flutter 정적 분석 규칙
├── android/                      # Android 앱 설정 (앱 이름: 대결 닌자왕)
├── ios/                          # iOS 앱 설정 (CFBundleDisplayName: 대결 닌자왕)
├── lib/
│   ├── main.dart                 # 앱 진입점
│   ├── theme/
│   │   └── ninja_theme.dart      # 다크 닌자 아케이드 테마 및 아이템 아이콘/색상
│   ├── models/
│   │   ├── grid_position.dart    # 보드 좌표 및 9칸 인접 감지 로직
│   │   ├── item_type.dart        # 아이템 10종 및 분류 매트릭스
│   │   ├── player_state.dart     # 에너지, 위치, 실드, 고정 턴, 인벤토리, 장착 칸
│   │   └── game_state.dart       # 턴 단계, 보드 상호작용, 상태바/알림 메시지 상태
│   ├── services/
│   │   └── ai_service.dart       # 1인 AI 대결용 닌자 AI 전략
│   ├── controllers/
│   │   └── game_controller.dart  # 턴·이동·공격·장착·투시·실드·승패 핵심 상태 관리
│   └── ui/
│       ├── screens/
│       │   └── game_screen.dart  # 메인 게임 화면 (AI 대결 / 로컬 2인 대결 지원)
│       └── widgets/
│           ├── status_header.dart     # 상단 상태바 및 에너지 게이지
│           ├── alert_banner.dart      # 전투 알림 메시지 배너 및 전투 기록
│           ├── ninja_board.dart       # 5x5 모바일 터치 게임 보드
│           ├── bottom_action_bar.dart # 이동/방어/공격/장착 버튼 + 공격 Skip + Next
│           ├── item_drawer_sheet.dart # 아이템 선택 바텀시트
│           └── guide_dialog.dart      # 단계별 도움말(Next 버튼 전환)
└── test/
    └── game_controller_test.dart # 핵심 규칙 및 아이템 10종 단위 테스트
```

## Flutter SDK 설치 후 실행 및 스토어 빌드

```powershell
# 1) Git 및 Flutter SDK 설치
winget install --id Git.Git -e
winget install --id Google.Flutter -e

# 2) 프로젝트 폴더 이동 후 플랫폼 리소스 보완 및 실행
cd "C:\Users\user\OneDrive\(3) 개인\대결 닌자왕"
flutter create . --project-name daegyeol_ninjawang --org com.ninjaking --platforms=android,ios
flutter pub get
flutter analyze
flutter test
flutter run -d chrome
```

- **Android (Google Play)**: `flutter build appbundle --release`
- **iOS (App Store)**: macOS + Xcode 환경에서 `flutter build ipa --release`
