npm - global command , comes with node

- npm -v
- node -v

package.json - manifest file (store important info about project)
manual approack (create package.json in root,create properties and condition)
npm init (step by step, press enter to skip)
npm init -y (set everything as default)

# local dependency

- `npm i <packagename>`

# global dependency

- `npm install -g <packagename>`
  `sudo npm install -g <packagename>` (mac)

# dev dependency

`npm i <packagename> -D`
<- (u can use '--save-dev' instad of -D) ->

# .gitignore

<-
containes the name of file or folder which should/will not will uploaded to git
currently we are ignoring node_modules and we will use package.json to install anything and everything related to node_modules after installing repo from git
->

# match dependency using package.json

<-
lets say we dont have node_modules and package-lock.json(which containes all the data related to all direct or indirect dependencys) we will run this command from the root
->

- `npm install`

# uninstall dependency

- `npm uninstall <packagename>`
