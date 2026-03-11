$env:Path = "C:\Program Files\nodejs;$env:Path"
$nodePath = "C:\Program Files\nodejs\node.exe"
$npmPath = "C:\Program Files\nodejs\npm.cmd"

Set-Location "C:\Users\Gabriel PC\Desktop\product-manager"

# Install dependencies
& $npmPath install

# Run the tests
& $nodePath node_modules\cypress\bin\cypress run

