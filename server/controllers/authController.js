import express from 'express';
import { ImapFlow } from 'imapflow';

// Connect to Googles mail server
const connect = async (req, res) => {
    const {email, password} = req.body;

    // Set up a new client to connect
    const client = new ImapFlow({
        host: 'imap.gmail.com',
        port: 993,
        secure: true,
        auth: {
            user: email,
            pass: password
        },
        logger: false
    });

    // connect to the client
    await client.connect();
    console.log('Connected to IMAP server');
    const lock = await client.getMailboxLock('INBOX');
    // Total emails in the inbox
    console.log(`Total emails: ${client.mailbox.exists}`);
    let emailTracker = {};
    try{
        // Checks if the inbox has messages
        if (client.mailbox.exists === 0) {
            console.log('No messages in mailbox');
            res.status(200).json({message: 'Connected, but no messages exist'});
            return;
        }
       
        // Fetch email number 1 to 2000, and than check if it is already in the object, If it is than increase the count by 1, if it isnt thsn create a new key calue pair
        for await (let message of client.fetch('1:2000', {envelope: true})){
            const email = message.envelope.from?.[0]?.address;
            if (email === undefined) return;

            if(emailTracker[email]){
                emailTracker[email]++
            }else{
                emailTracker[email] = 1;
            }
        }
        //console.log(emailTracker);

        // Converts it into an array than sorts it from largest to smallest
        const emailTrackerArr = (Object.entries(emailTracker)).sort((a, b) => b[1] - a[1]);

        console.log(emailTrackerArr)

    }catch(e){
        console.log(e.message)
        e.status = 500;
        res.status(e.status).json(e);
    }finally{
        lock.release();
    }

    await client.logout();
    console.log('Disconnected');

    res.status(200).json({message: 'success'});
}

export default connect