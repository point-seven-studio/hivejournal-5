# hivejournal-5

To Remove and Re-Install your local packages (node_modules and ios/Pods), run:
1) Install this GLOBALLY or it won't be recognized:

```npm i -g react-native-clean-project```

2) npm run clean

Choose these options:
```
Wipe iOS build folder? (Y/n) Y
Wipe iOS Pods folder? (Y/n) Y
Update pods? (Y/n) n     <--- a 'pod install' will be run after this script finishes
Wipe android build folder? (Y/n) n
Clean Android project? (Y/n) n
Wipe node_modules folder? (Y/n) Y
Update brew? (Y/n) n
```