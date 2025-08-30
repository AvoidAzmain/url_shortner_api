async function handleGenerateNewShortURL(req,res) {
    const { nanoid } = await import('nanoid');
    const URL = require('../models/url');
    const body = req.body;
    if(!body.url) return res.status(400).json({error: 'url is not found'})

    const shortId = nanoid(8);
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.json({id: shortId});
}

module.exports = {
    handleGenerateNewShortURL,
};
