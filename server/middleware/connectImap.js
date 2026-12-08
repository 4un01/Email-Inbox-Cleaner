import { ImapFlow } from 'imapflow';

// Connect to Googles mail server and find out whose serving the most mail
const connectImap = async (req, res, next) => {
    const { email, password } = req.body;
    const badInput = { message: 'Enter a Gmail address and a 16-letter app password' };

    // 1. Type check first
    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json(badInput);
    }

    // 2. Clean
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.replace(/\s/g, '');

    // 3. Content checks
    const atIndex = cleanEmail.indexOf('@');
    const domain = cleanEmail.slice(atIndex + 1);

    if (
        cleanEmail.length > 254 ||
        atIndex <= 0 ||
        domain.length === 0 ||
        cleanPassword.length !== 16
    ) {
        return res.status(400).json(badInput);
    }

    // Set up a new client to connect
    const client = new ImapFlow({
        host: 'imap.gmail.com',
        port: 993,
        secure: true,
        auth: {
            user: cleanEmail,
            pass: cleanPassword
        },
        logger: false
    });

    // connect to the client
    try{
        await client.connect();
        console.log('Connected to IMAP server');
        req.client = client;
        req.email = cleanEmail;
    }catch(e){
        console.log(e.message);
        if (e.authenticationFailed) return res.status(401).json({ message: 'Wrong email or app password' });
        return res.status(500).json({ message: 'Something went wrong, please try again' });
    }
    // For Middleware to move onto the next controller
    next();
}

export default connectImap;