const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const Banner = require("./Model/Bannerdb");
const Category = require("./Model/Categorydb");
const Productdetail = require("./Model/Productdetaildb");
const Signupdata = require("./Model/Registerdb")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const verifytoken = require("./Components/Verifytoken")
const authorizeRoles = require("./Components/authorizeRole")
const webpush = require('web-push');  //npm web-push
const Pushnotification = require("./Model/notificationuserdb")
const Mainbanner = require("./Model/Mainbannerdb")
const Cart = require("./Model/Cartdb")
const deliver = require("./Model/Deliverydb")
const Order = require("./Model/orderdetaildb")

require("dotenv").config();

const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));




// const vapidKeys = webpush.generateVAPIDKeys();
// console.log(vapidKeys)

const publicKey = "BE0TaQb1La65NZdLdZCgwmxfyPipy9h9sSOEtTaQzchNFW-tdT8C-0Gk4ttj3oF-3hJdxFw4DuNc-aJ5l_YVVtw";
const privateKey = "9PwYZriABXaNE0A_ETrBB8ASXtbKAWYzQ5DFPpIzc7s";

webpush.setVapidDetails("mailto:example@yourdomain.org", publicKey, privateKey);

// Routes

// app.post("/order",async(req,res)=>{

//   try {
    
    
//     const {name,email,number,address,addressregion,deliverytime,instruction,items,quantity} = req.body;

//     if(!name || !email || !number || !address || !deliverytime  || !items || !quantity){
//       return res.status(400).json({success:false , message:"all fields are required"})
//     }

//     const datas = new Order({name,email,number,address,deliverytime,instruction,items,quantity})

//     await datas.save()

// return res.status(200).json({success:true , message:"successfully order place"})

    
//   } catch (error) {
//     console.error(error)
//     return res.status(500).json({success:false , message:"internal server error in order delivery"})
    
//   }
// })


app.post("/order", async (req, res) => {
  try {
    const {
      name,
      email,
      number,
      address,
      addressregion,
      deliverytime,
      instruction,
      items
    } = req.body;

    // Validation
    if (!name || !email || !number || !address || !deliverytime || !items || items.length === 0) {
      return res.status(400).json({ success: false, message: "All required fields must be filled" });
    }

    // Create new order
    const newOrder = new Order({
      name,
      email,
      number,
      address,
      addressregion,
      deliverytime,
      instruction: instruction || "",
      items
    });

    await newOrder.save();

    return res.status(200).json({ success: true, message: "Order placed successfully" });

  } catch (error) {
    console.error("Order error:", error);
    return res.status(500).json({ success: false, message: "Internal server error in order delivery" });
  }
});



app.get("/checkout/:id", verifytoken, async (req, res) => {
  try {
    const userId = req.params.id; // URL se ID
    const cartItems = await Cart.find({ userId }); // Sirf is user ke cart items
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/getproductdetail/:id", async (req, res) => {
  try {
    const product = await Productdetail.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    return res.status(200).json({ success: true, product });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
});



app.post("/deliverydata" , async(req,res)=>{
  try {
      const {city , area} = req.body

  if(!city || !area)
    return res.status(400).json({success : false , message:"all fields are required"})

  const data = new deliver({city , area})

  await data.save()

  return res.status(200).json({success:true , message:"successfully submitted"})
  } catch (error) {
   return res.status(500).json({success:false , message:"internal server error in delivery data "})
  }


})




app.post("/subscribe", async (req, res) => {
  try {
    const { subscription } = req.body;
    if (!subscription || !subscription.endpoint) {
      return res.status(400).json({ success: false, message: "Invalid subscription" });
    }

    const exists = await Pushnotification.findOne({ "subscription.endpoint": subscription.endpoint });
    if (!exists) {
      await new Pushnotification({ subscription }).save();
      console.log("New subscription saved");
    } else {
      console.log("Subscription already exists");
    }

    return res.status(200).json({ success: true, message: "Subscription saved" });
  } catch (error) {
    console.error("Error saving subscription:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

app.post("/send", async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const payload = JSON.stringify({ title, body });
    const subscriptions = await Pushnotification.find();

    if (!subscriptions.length) {
      return res.status(404).json({ success: false, message: "No subscriptions found" });
    }

    await Promise.all(
      subscriptions.map(async (subscriber) => {
        try {
          await webpush.sendNotification(subscriber.subscription, payload);
          console.log("Notification sent to:", subscriber.subscription.endpoint);
        } catch (error) {
          console.error("Push error:", error.message);
          if (error.statusCode === 410 || error.statusCode === 404) {
            await Pushnotification.deleteOne({ "subscription.endpoint": subscriber.subscription.endpoint });
            console.log("Removed invalid subscription");
          }
        }
      })
    );

    return res.status(200).json({ success: true, message: "Notifications sent" });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ success: false, message: "Notification sending failed" });
  }
});



app.delete("/getbannerdelete/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const checkdelid = await Banner.findById(req.params.id);

    if (!checkdelid) {
      return res.status(404).json({
        success: false,
        message: "Item not found in database",
      });
    }

    await cloudinary.uploader.destroy(checkdelid.publicId);
    await Banner.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Banner deleted successfully from DB and Cloudinary",
    });
  } catch (error) {
    console.error("Banner delete error:", error);
    return res.status(500).json({
      success: false,
      message: "Error in banner delete",
    });
  }
});

app.delete("/categorydelete/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const checkid = await Category.findById(req.params.id);
    if (!checkid)
      return res
        .status(404)
        .json({ success: false, message: "category not found io database" });

    await cloudinary.uploader.destroy(checkid.publicId);
    await Category.findByIdAndDelete(req.params.id);

    res
      .status(200)
      .json({ success: true, message: "category delete in DB and cloudinary" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: "error in category item not deleted" });
  }
});

app.delete("/delete/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const checkid = await Productdetail.findById(req.params.id);
    if (!checkid) return res.status(404).json({ error: "File not found" });

    await cloudinary.uploader.destroy(checkid.publicId);
    await Productdetail.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted from DB and Cloudinary" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

app.get("/getproductdetail", async (req, res) => {
  try {
    const productinformation = await Productdetail.find();
    return res.status(200).json({ success: true, productinformation });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch data",
      error: error.message,
    });
  }
});


app.post("/productdetail",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { category, name, brand, price, weight, image , section } = req.body;

    // Validate required fields
    if (!category || !name || !brand || !price || !weight || !image || !section) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
const uploadStripped = image.replace(/^data:image\/\w+;base64,/, "");
    // Upload image to Cloudinary
   const result = await cloudinary.uploader.upload(image, {
  folder: "productdetail",
  resource_type: "image",
});

    // Store product details in MongoDB
    const store = new Productdetail({
      category,
      name,
      brand,
      price,
      weight,
      section,
      image: result.secure_url,
      publicId: result.public_id,
    });

    await store.save();

    return res.status(201).json({
      success: true,
      message: "Product detail successfully added",
    });
  } catch (error) {
    console.error("Error adding product:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
});

app.get("/getbanner", async (req, res) => {
  try {
    const banners = await Banner.find();
    return res.status(200).json({ success: true, banners });
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "data banner is not fetch" });
  }
});

app.get("/getcategory", async (req, res) => {
  try {
    const categories = await Category.find();
    return res.status(200).json({ success: true, categories });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: "data is not fetch " });
  }
});

app.post("/category",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { name, image } = req.body;
    if (!name || !image) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(image, {
      folder: "categories",
    });

    const newCategory = new Category({
      name,
      image: result.secure_url,
      publicId: result.public_id,
    });

    // Save the category document
    await newCategory.save();

    return res
      .status(200)
      .json({ success: true, message: "Category added successfully" });
  } catch (error) {
    console.error("Error adding category:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
});

app.post("/banner", verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { file } = req.body;

    if (!file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // Upload to Cloudinary with error handling
    const result = await cloudinary.uploader.upload(file, {
      folder: "banners",
    }).catch((err) => {
      console.error("❌ Cloudinary upload error:", err);
      return null;
    });

    // Check if upload failed
    if (!result || !result.secure_url) {
      return res.status(500).json({ success: false, message: "Cloudinary upload failed" });
    }

    // Create banner document
    const newBanner = new Banner({
      file: result.secure_url,
      publicId: result.public_id,
    });

    // Save to DB
    await newBanner.save();

    return res.status(200).json({ success: true, message: "Banner uploaded successfully" });

  } catch (error) {
    console.error("🚨 Server error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
});


app.put("/category/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { name, image } = req.body;

    const checkid = await Category.findById(req.params.id);

    if (!checkid) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });
    }

    if (image) {
      if (checkid.publicId) {
        await cloudinary.uploader.destroy(checkid.publicId);
      }

      const result = await cloudinary.uploader.upload(image, {
        folder: "categories",
      });

      checkid.image = result.secure_url;
      checkid.publicId = result.public_id;
    }

    checkid.name = name;

    const updated = await checkid.save();

    res.status(200).json({ success: true, updated });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: "Update failed" });
  }
});

app.put("/banner/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { file } = req.body;

    const checkid = await Banner.findById(req.params.id);
    if (!checkid)
      return res
        .status(404)
        .json({ success: false, message: "banner id not found" });

    if (file) {
      if (checkid.publicId) {
        await cloudinary.uploader.destroy(checkid.publicId);

        const result = await cloudinary.uploader.upload(file, {
          folder: "banners",
        });

        checkid.file = result.secure_url;
        checkid.publicId = result.public_id;
      }
    }
    const updated = await checkid.save();

    return res.status(200).json({ success: true, updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: message.error });
  }
});

app.put("/addeditdeleteitem/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { category, name, brand, price, weight, image } = req.body;



    const checkid = await Productdetail.findById(req.params.id);

    if (!checkid)
      return res
        .status(404)
        .json({ success: false, message: "productdetail id not found " });

    if (image) {
      await cloudinary.uploader.destroy(checkid.publicId);
      const result = await cloudinary.uploader.upload(image, {
        folder: "productdetail",
      });

      checkid.image = result.secure_url;
      checkid.publicId = result.public_id;
    }

    checkid.category = category;
    checkid.name = name;
    checkid.brand = brand;
    checkid.price = price;
    checkid.weight = weight;

    const updated = await checkid.save();

    return res
      .status(200)
      .json({ success: true, updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "edit not successfullty" });
    console.error(error);
  }
});


app.post("/signupdata",async(req,res)=>{

  try {
    const {name , email , password} = req.body

    if(!name || !email || !password){
      return res.status(400).json({success:false , message:"all fields are required"})
    }


    const emailalreadyexist = await Signupdata.findOne({email})

    if(emailalreadyexist){
      return res.status(401).json({success:false , message:"email already exist please login "})
    }

     const hashpassword = bcrypt.hashSync(password , 10)

    const data = new Signupdata({name , email , password:hashpassword})   
    await data.save()

    return res.status(200).json({success:true , message:"user registered"})



  } catch (error) {

    console.error(error)
    return res.status(500).json({success:false , message:"user not  registered"})
    
  }

})

app.post("/logindata" , async(req,res)=>{
  try {
    const {email, password} = req.body

    if(!email || !password){
      return res.status(400).json({success:false , message:"all fields are required"})
    }

    const emailcheck = await Signupdata.findOne({email})

    if(!emailcheck){
      return res.status(401).json({success:false , message:"email not exist first registered"})
    }


  const passwordcompare =  await bcrypt.compare(password , emailcheck.password)
if(!passwordcompare){
return res.status(401).json({success:false , message:"password are not  correct "})}



const token = jwt.sign({id:emailcheck._id, role:emailcheck.role}, process.env.JWT_SECRET,{expiresIn:"7d"})



return res.status(200).json({success:true , token , user: {
    id: emailcheck._id,
    name: emailcheck.name,
    email: emailcheck.email,
    role: emailcheck.role,
  }})

 



  } catch (error) {

    console.error(error)

    return res.status(500).json({success:false , message:"something went wrong"})
    
  }
})

app.get("/getsignupdata", async(req,res)=>{
  try {
      const signupdata = await Signupdata.find()

  res.status(200).json({success:true , signupdata})
  } catch (error) {
    res.status(500).json({success:false , message:error})
  }


})


app.get("/getmainbanner", async (req, res) => {
  try {
    const categories = await Mainbanner.find();
    return res.status(200).json({ success: true, categories });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: "data is not fetch " });
  }
});


app.put("/mainbanner/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { name, image } = req.body;

    const checkid = await Mainbanner.findById(req.params.id);

    if (!checkid) {
      return res
        .status(404)
        .json({ success: false, message: "main banner not found" });
    }

    if (image) {
      if (checkid.publicId) {
        await cloudinary.uploader.destroy(checkid.publicId);
      }

      const result = await cloudinary.uploader.upload(image, {
        folder: "mainbanner",
      });

      checkid.image = result.secure_url;
      checkid.publicId = result.public_id;
    }

    checkid.name = name;

    const updated = await checkid.save();

    res.status(200).json({ success: true, updated });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: "Update failed" });
  }
});

app.put("/signupdata/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { name, email , role } = req.body;

    const checkid = await Signupdata.findById(req.params.id);

    if (!checkid) {
      return res
        .status(404)
        .json({ success: false, message: "main banner not found" });
    }

   
    checkid.name = name;
    checkid.email = email;
    checkid.role = role

    const updated = await checkid.save();

    res.status(200).json({ success: true, updated });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: "Update failed" });
  }
});


app.post("/mainbanner", verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const { name, image } = req.body;

    if (!name || !image) {
      return res.status(400).json({
        success: false,
        message: "All fields are required (name, image)",
      });
    }

    if (!image.startsWith("data:image")) {
      return res.status(400).json({
        success: false,
        message: "Invalid image format sent",
      });
    }

    const result = await cloudinary.uploader.upload(image, {
      folder: "mainbanner",
    });

    const newCategory = new Mainbanner({
      name,
      image: result.secure_url,
      publicId: result.public_id,
    });

    await newCategory.save();

    return res.status(200).json({
      success: true,
      message: "Category added successfully",
    });
  } catch (error) {
    console.error("❌ Error adding category:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});



app.delete("/mainbanner/:id",verifytoken, authorizeRoles("owner", "employee"), async (req, res) => {
  try {
    const checkid = await Mainbanner.findById(req.params.id);
    if (!checkid)
      return res
        .status(404)
        .json({ success: false, message: "category not found io database" });

    await cloudinary.uploader.destroy(checkid.publicId);
    await Mainbanner.findByIdAndDelete(req.params.id);

    res
      .status(200)
      .json({ success: true, message: "category delete in DB and cloudinary" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: "error in category item not deleted" });
  }
});









app.get("/cartitems", verifytoken, async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const cartItems = await Cart.find({ userId });
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/addtocart", verifytoken, async (req, res) => {
  try {
    const { productId, name, weight, price, quantity, image } = req.body;

    if (!productId || !name || !weight || !price || !quantity || !image) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const qty = Number(quantity);

    // Check if product already exists in user's cart
    const existing = await Cart.findOne({ userId: req.userId, productId });

    if (existing) {
      existing.quantity += qty;
      await existing.save();
      return res.status(200).json({ message: "Quantity updated", cartItem: existing });
    }

    // Upload to Cloudinary only if new product
    const uploadRes = await cloudinary.uploader.upload(image, { folder: "cart" });

    const cartItem = new Cart({
      userId: req.userId,
      productId,
      name,
      weight,
      price: Number(price),
      quantity: qty,
      image: uploadRes.secure_url,
      public_id: uploadRes.public_id,
    });

    await cartItem.save();

    res.status(201).json({ message: "Product added to cart", cartItem });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ error: error.message });
  }
});


app.get("/getsignupdataa", verifytoken, async (req, res) => {
  try {
    const userId = req.user.id; // verifytoken middleware me set hota hai
    const signupdata = await Signupdata.findById(userId);

    if (!signupdata) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, signupdata });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});





// app.post("/addtocart", verifytoken, async (req, res) => { 
//   try {
//     const { name, price, quantity, imageBase64, weight } = req.body;
//     const userId = req.user.id;

//     if (!name || !price || !quantity || !imageBase64) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     // Upload image to Cloudinary
//     const uploadRes = await cloudinary.uploader.upload(imageBase64, {
//       folder: "cart_images"
//     });

//     const newCartItem = new Cart({
//       userId,
//       name,
//       price,
//       quantity,
//       weight,
//       image: uploadRes.secure_url,
//       public_id: uploadRes.public_id
//     });

//     await newCartItem.save();

//     res.status(201).json({ success: true, message: "Item added to cart", data: newCartItem });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// ✅ Update quantity



app.patch("/cartitems/:id", verifytoken, async (req, res) => {
  try {
    const { quantity } = req.body;

    if (quantity <= 0) {
      return res.status(400).json({ success: false, message: "Quantity must be greater than 0" });
    }

    const updatedItem = await Cart.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id }, // ensure ownership
      { quantity },
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    res.status(200).json({ success: true, message: "Quantity updated", data: updatedItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Delete cart item
app.delete("/cartitems/:id", verifytoken, async (req, res) => {
  try {
    const cartItem = await Cart.findOne({ _id: req.params.id, userId: req.user.id });

    if (!cartItem) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    if (cartItem.public_id) {
      await cloudinary.uploader.destroy(cartItem.public_id);
    }

    await Cart.findByIdAndDelete(cartItem._id);

    res.status(200).json({ success: true, message: "Item and image deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});




mongoose.connect("mongodb://localhost:27017/bakkery").then(() => {
  console.log("Connected to MongoDB");
});

app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});


