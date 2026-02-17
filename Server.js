import express from "express";
const app = express()

app.use(express.json())

const notes = []
            //POST method: To post/send Data to the Server
app.post("/Project" , (req, res) => {
    notes.push(req.body)
    res.status(201).json({
        mes: "The data is Send Successfullly!"
        
    })
    console.log(notes);
    
})
            //Get method: To get/fetch Data from the Server
app.get("/Project" , (req, res) => {
    res.status(200).json({
        mes: "The data is get from the server",
        notes: notes
    })
  
})

        //Delete method : To delete Data from the server
app.delete("/Project/:index", (req, res) => {
    const theIndex = req.params.index
    delete notes [ theIndex ]
    res.status(200).json({
        mes: "The Data is Deleted Succcessfully"
    })
   
})

        //PATCH method: To change/Undate the that data which is already on the server
app.patch("/Project/:index" ,  (req, res) => {
    const index = req.params.index
    const name = req.body.name

    notes [index].name = name

    res.status(200).json({
        ms: "The Data is Updated!!!"
    })
})

app.listen(6000, () => {
    console.log("The port in Connting..");
    
})
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  // import express from "express"
    // const app = express()
    // const notes = []

    // app.post("/", (req, res) => {
        
    // })
    
    // app.listen(1000, () => { console.log("Conecting")}
    // )












    // // app.use(express.json())
    // // app.post("/test", (req, res) => {
    // //     notes.push(req.body)
    // //     res.status(201).json({
    // //         mess: "The data is Successfully Send"
    // //     })
    // // })

    // // // app.delete("/test/:index" , (req, res) => {
    // // //     const Val = req.params.index

    // // //     delete notes [ Val ]

    // // //     res.status(200).json({
    // // //         mes: "The component is Deleted successfullly"
    // // //     })
    // // // })

    // // // app.delete("/test/:index") =>     :index=Dynamic(change)
    // // //const indx = req.params.index
    // // app.get("/test", (req, res) => {
    // //     res.status(200).json({
    // //         messege: "The data is fetch successfully",
    // //         notes: notes
    // //     })
    // //     console.log(req.body);
        
    // // })

    // // // app.patch("/test:index", (req, res) => {
    // // //     const index = req.params.index
    // // //     const description = req.body.description
    // // //     notes [ index ].description = description
    // // //     console.log(description);
        
    // // //     res.status(200).json({
    // // //         mes : "Ok Done!"
    // // //     })
    // // // })


    // app.listen(1000, () => { console.log("Conecting")}
    // )