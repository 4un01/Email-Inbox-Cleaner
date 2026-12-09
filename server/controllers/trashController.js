const trash = async (req, res) => {
    const client = req.client;
    const {addresses} = req.body;
    let lock;

    try{
        // Basic checks to ensure no emails get deleted by accident
        if(!Array.isArray(addresses) || addresses.length === 0){
            return res.status(400).json({message: 'Invalid email address'});
        }
        for(let message of addresses){
            if(typeof message !== 'string') return res.status(400).json({message: 'Invalid email address'});
            const indexOfAt = message.indexOf('@');
            const domain = message.slice(indexOfAt + 1);
            if(indexOfAt <= 0 || domain.length === 0){
                return res.status(400).json({message: 'Invalid email address'});
            }
        }

        lock = await client.getMailboxLock('INBOX');
        console.log(`Total emails: ${client.mailbox.exists}`);
        console.log(addresses);

        // Gets the path e.g. [Gmail]\Bin, could be different names for the same Trash folder so this ensures consistency
        let path;
        const mailboxes = await client.list();
        for (let mailbox of mailboxes){
            if(mailbox.specialUse === '\\Trash'){
                path = mailbox.path;
            }
        }
        if(!path){
            throw new Error('No trash folder found');
        }

        // Loops through the addresses array and gets their uids, sequence numbers can change so UIDs better suited
        let uidsToMove = [];
        for(let address of addresses){
            const adressUids = await client.search({from: address, flagged: false}, {uid: true});
            uidsToMove.push(...adressUids)
        }
        console.log(uidsToMove);
        if(uidsToMove.length === 0) {
            return res.status(200).json({ message: 'No emails to move' });
        }

        // Moving the UIDs to the trashed folder
        let move = await client.messageMove(uidsToMove, path, {uid: true});
        if(move){
            console.log('emails moved');
            res.status(200).json({message: `Moved ${uidsToMove.length} To Bin`});

        }else{
            throw new Error('Move failed');
        }

    }catch(e){
        console.log(e.message);
        res.status(500).json({message: 'Something went wrong please try again'});
    }finally{
        lock?.release();
        await client.logout();
        console.log('Disconnected')
    }
};


export default trash;