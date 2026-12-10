# Inbox Cleaner

## About this project

In this project I will be using the IMAP (Interner Message Access Protocol) to clean and organise a persons email (gmail, outlook, hotmail etc). I'm using IMAP instead of the many available apis for several of these mail apps because I want the tool to be able to be used on a variety of different email clients. The tech stack used is ERN (Express.js, React, Node.js) I dont use any kind of storage system as I do not intend to store any data about the users email or password as that could violate privacy laws as well as my own ethics.

## Setup

As this is a web appication not much setup is needed. However currently in version 1 of this website I need a users app password which is different to their regular email password. Microsoft which is responsible for outlook and hotmail have discontinued support for app passwords so the first version of this website will be limited ot gmail. To find your gmail app password:
- **Turn on 2 step verification**
- **go to myaccount.google.com/apppasswords**
- **Enter the name of the app you're creating the app password for and click on "Create". The name is just a label for you, e.g. "Inbox Cleaner"**
- **Copy the 16-character password straight away. In case you've accidentally closed the window too early, you have to go back to step 1 and create another Gmail app password**