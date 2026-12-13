exports.render =
    function (req, res) {
        if (req.session.lastVisit) {
            console.log(req.session.lastVisit);
        }
        req.session.lastVisit = new Date();

        var myname = "Richard Southwell";
        var header = "The MEAN Stack";

        var definitions = [
            {
                name: "MongoDB",
                definition: "A NoSQL database that stores and manages data using flexible document structures."
            },
            {
                name: "Express",
                definition: "A web application framework for Node.js that simplifies routing and handling server requests."
            },
            {
                name: "Angular",
                definition: "A front-end framework used to build dynamic and interactive web applications."
            },
            {
                name: "Node.js",
                definition: "A JavaScript runtime environment that allows developers to execute JavaScript outside a web browser."
            }
        ];

        res.render('index', {
            title: header,
            myname: myname,
            header: header,
            definitions: definitions
        });
    };