const ProductController = {
    index: (req, res) => {
        res.json({
            name: "Erős István, II-E, 2025-10-20",
            status: "succes",
            crud: "read",
            endpoint: "/api/products"
        })
    },



     store: (req, res) => {
        res.json({
            name: "Erős István, II-E, 2025-10-20",
            status: "succes",
            crud: "create",
            endpoint: "/api/products"
        })
    },


     update: (req, res) => {
        res.json({
            name: "Erős István, II-E, 2025-10-20",
            status: "succes",
            crud: "update",
            endpoint: "/api/products"
        })
    },


     destroy: (req, res) => {
        res.json({
            name: "Erős István, II-E, 2025-10-20",
            status: "succes",
            crud: "delete",
            endpoint: "/api/products"
        })
    }
}


    export default ProductController