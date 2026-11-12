; Brand copy for the assisted NSIS installer.
; MUI2 shares MUI_WELCOMEPAGE_* and MUI_FINISHPAGE_* between the installer and
; uninstaller, so each build sets its own copy immediately before its pages.
; Keep the stock finish-page launch action: do not define customFinishPage.

!define MUI_DIRECTORYPAGE_TEXT_TOP "Clutch Marks installs for your Windows account. The folder below is where the app lives. Your notes and progress stay in your account."

!macro customWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Welcome to Clutch Marks"
  !define MUI_WELCOMEPAGE_TEXT "Clutch Marks brings your subjects, notes, flashcards and progress into one calm study desk on Windows.$\r$\n$\r$\nSetup installs the app for your Windows account. You can choose the folder on the next pages."
  !define MUI_FINISHPAGE_TITLE "Clutch Marks is ready"
  !define MUI_FINISHPAGE_TEXT "Clutch Marks is installed for this Windows account."
  !define MUI_FINISHPAGE_RUN_TEXT "Launch Clutch Marks"
  !insertmacro MUI_PAGE_WELCOME
!macroend

!macro customUnWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Uninstall Clutch Marks"
  !define MUI_WELCOMEPAGE_TEXT "This removes Clutch Marks from this PC. Your account and study record are not deleted.$\r$\n$\r$\nChoose Uninstall to continue."
  !insertmacro MUI_UNPAGE_WELCOME
!macroend

!macro customUninstallPage
  !define MUI_FINISHPAGE_TITLE "Clutch Marks has been removed"
  !define MUI_FINISHPAGE_TEXT "The app has been removed from this PC. Your account and study record have not been changed."
!macroend
