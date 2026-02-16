    import express from "express"
    const app = express()
    const notes = []

    
    app.listen(1000, () => { console.log("Conecting")}
    )












    // app.use(express.json())
    // app.post("/test", (req, res) => {
    //     notes.push(req.body)
    //     res.status(201).json({
    //         mess: "The data is Successfully Send"
    //     })
    // })

    // // app.delete("/test/:index" , (req, res) => {
    // //     const Val = req.params.index

    // //     delete notes [ Val ]

    // //     res.status(200).json({
    // //         mes: "The component is Deleted successfullly"
    // //     })
    // // })

    // // app.delete("/test/:index") =>     :index=Dynamic(change)
    // //const indx = req.params.index
    // app.get("/test", (req, res) => {
    //     res.status(200).json({
    //         messege: "The data is fetch successfully",
    //         notes: notes
    //     })
    //     console.log(req.body);
        
    // })

    // // app.patch("/test:index", (req, res) => {
    // //     const index = req.params.index
    // //     const description = req.body.description
    // //     notes [ index ].description = description
    // //     console.log(description);
        
    // //     res.status(200).json({
    // //         mes : "Ok Done!"
    // //     })
    // // })


    app.listen(1000, () => { console.log("Conecting")}
    )