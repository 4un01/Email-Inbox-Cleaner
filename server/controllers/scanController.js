const scan = async (req, res) => {
    const email = req.body
    const client = req.client;
    let lock;
    let emailTracker = {};

    try{
        lock = await client.getMailboxLock('INBOX');
        // Total emails in the inbox
        console.log(`Total emails: ${client.mailbox.exists}`);

        // Checks if the inbox has messages
        if (client.mailbox.exists === 0) {
            console.log('No messages in mailbox');
            res.status(200).json({message: 'Connected, but no messages exist'});
            return;
        }
       
        // Fetch all emails, and than check if it is already in the object, If it is than increase the count by 1, if it isnt thsn create a new key value pair
        for await (let message of client.fetch('1:*', {envelope: true})){
            const name = message.envelope.from?.[0]?.name
            const emailAddress = message.envelope.from?.[0]?.address;
            if (!emailAddress || emailAddress === email) continue;

            if(emailTracker[emailAddress]){
                emailTracker[emailAddress].count++
            }else{
                emailTracker[emailAddress] = {count: 1, name: name};
            }
        }

        // Converts it into an array than sorts it from largest to smallest
        const emailTrackerArr = (Object.entries(emailTracker)).sort((a, b) => b[1].count - a[1].count);

        console.log(emailTrackerArr.slice(0, 5));
        res.status(200).json(emailTrackerArr.slice(0, 5));

    }catch(e){
        console.log(e.message);
        return res.status(500).json({ message: 'Something went wrong, please try again' });
    }finally{
        lock?.release();
        await client.logout();
        console.log('Disconnected');
    }
}

export default scan;