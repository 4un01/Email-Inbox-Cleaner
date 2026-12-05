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

    await client.connect();
    console.log('Connected to IMAP server');
    const lock = await client.getMailboxLock('INBOX');
    try{
        if (client.mailbox.exists === 0) {
            console.log('No messages in mailbox');
            res.status(200).json({message: 'Connected, but no messages exist'})
        }
        console.log('Messages in INBOX:', client.mailbox.exists);

    }catch(e){
        console.log(e.message)
        e.status = 500;
        res.status(e.status).json(e);
    }finally{
        lock.release();
    }

    await client.logout();
    console.log('Disconnected');
}

export default connect