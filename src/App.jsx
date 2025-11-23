// my version //

// import React, { useEffect, useState } from 'react'
// import {toast,ToastContainer} from 'react-toastify'


// function App(){
//   var[Data,setData] = useState([])
//   var[Cart,setCart] = useState([])
//   var[Search,setSearch] = useState([])
//   var[allData,setallData] = useState([])   // this all data is for categories and set categories//

//   async function fetchData(){
//     var result = await fetch("https://fakestoreapi.com/products")
//     var myres = await result.json()
//     setData(myres)
//     setallData(myres)
//   }

//   useEffect(()=>{       
//     fetchData()
//   },[])

//   useEffect(()=>{
//     var filterData = allData.filter(item=> item.title.toLowerCase().includes(Search))
//     setData(filterData)

//   },[Search])

//   function Addtocart(myitem){
//     var existitem = Cart.find(Cartitem=> Cartitem.id == myitem.id)
//     if(!existitem){
//         setCart([...Cart,myitem])
//         toast.success("item added to cart")
//     }
//     else{
//         toast.warn("Item already in cart")
//     }
//     // setCart([...Cart,myitem])
//   }

//   function Remove(myitem){
//     var newcart = Cart.filter(item=> item.id !== myitem.id)
//     setCart(newcart)
//     toast.success("Item removed from the cart")
//   }


//   // // for search products//

//   // function handleSearch(){
//   //   var searchitem = Data.filter(item=> item.title === Search)
//   //   setData(searchitem)
//   // }


//   var array =[
//     "All",
//     "men's clothing",
//     "jewelery",
//     "electronics",
//     "women's clothing"

//   ]


//   function filterCategory(myitem){
//     if(myitem === "All"){
//       setData(allData)
//     }
//     else{
//     var category = allData.filter(item=> item.category == myitem)
//     setData(category)
//     }
//   }




//   return(
//     <div>
//       <ToastContainer autoClose={1000}/>
//       <input value={Search} onChange={(e)=>{setSearch(e.target.value)}}  placeholder='search for products' type="text" />
//       {/* <button onClick={handleSearch}>Search</button> */} 

//       <div>
//       {
//         array.map((item)=>{
//           return(
//             <div>
//               <h1 onClick={()=>filterCategory(item)}>{item}</h1>
//             </div>
//           )
//         })
//       }

//       </div>
      
//       {
//         Data.map((item)=>{
//           return(
//             <div>
//               <h1>{item.id}</h1>
//               <h1>{item.title}</h1>
//               <img src={item.image} alt="" />
//               <h1>{item.price}</h1>
//               <button onClick={()=>Addtocart(item)}>Add to Cart</button>
//             </div>
//           )
//         })
//       }

//       <div>
//         {
//             Cart.map((item)=>{
//                 return(
//                     <div>
//                         <h1>Your Cart ({Cart.length})</h1>
//                         <h1>{item.id}</h1>
//                         <h1>{item.title}</h1>
//                         <img src={item.image} alt="" />
//                         <h1>{item.price}</h1>
//                         <button onClick={()=>Remove(item)}>Remove</button>


//                     </div>
//                 )
//             })
//         }


        
//       </div>


//     </div>
//   )
// }
// export default App


// ai //

import React, { useEffect, useState } from 'react'
import {toast,ToastContainer} from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"
import "./App.css"

function App(){
  var[Data,setData] = useState([])
  var[Cart,setCart] = useState([])
  var[Search,setSearch] = useState([])
  var[allData,setallData] = useState([])

  async function fetchData(){
    var result = await fetch("https://fakestoreapi.com/products")
    var myres = await result.json()
    setData(myres)
    setallData(myres)
  }

  useEffect(()=>{ fetchData() },[])

  useEffect(()=>{
    var filterData = allData.filter(item=> 
      item.title.toLowerCase().includes(Search.toLowerCase())
    )
    setData(filterData)

  },[Search])

  function Addtocart(myitem){
    var existitem = Cart.find(Cartitem=> Cartitem.id == myitem.id)
    if(!existitem){
        setCart([...Cart,myitem])
        toast.success("Item added to cart")
    }
    else{
        toast.warn("Item already in cart")
    }
  }

  function Remove(myitem){
    var newcart = Cart.filter(item=> item.id !== myitem.id)
    setCart(newcart)
    toast.success("Item removed from the cart")
  }

  var array =[
    "All",
    "men's clothing",
    "jewelery",
    "electronics",
    "women's clothing"
  ]

  function filterCategory(myitem){
    if(myitem === "All"){
      setData(allData)
    }
    else{
        var category = allData.filter(item=> item.category == myitem)
        setData(category)
    }
  }

  return(
    <div className="container">

      <ToastContainer position="top-right" autoClose={1000}/>
      <h1 className='title'>BUY HUB</h1>

      {/* SEARCH */}
      <input 
        value={Search} 
        onChange={(e)=>{setSearch(e.target.value)}}  
        placeholder='Search for products' 
        type="text" 
        className="searchBar"
      />



      {/* CATEGORY BUTTONS */}
      <div className="categoryWrapper">
        {
          array.map((item)=>{
            return(
              <button 
                className="categoryBtn"
                onClick={()=>filterCategory(item)}
              >
                {item}
              </button>
            )
          })
        }
      </div>

      {/* PRODUCTS */}
      <div className="productGrid">
        {
          Data.map((item)=>{
            return(
              <div className="productCard">
                <img src={item.image} alt="" className="productImg"/>
                <h1 className="productTitle">{item.title}</h1>
                <h2 className="productPrice">₹ {item.price}</h2>
                <button className="addBtn" onClick={()=>Addtocart(item)}>
                  Add to Cart
                </button>
              </div>
            )
          })
        }
      </div>

      {/* CART */}
      <h1 className="cartHeading">Your Cart ({Cart.length})</h1>

      <div className="cartGrid">
        {
          Cart.map((item)=>{
            return(
              <div className="cartCard">
                <img src={item.image} alt="" className="cartImg"/>
                <h1 className="cartTitle">{item.title}</h1>
                <h2 className="cartPrice">₹ {item.price}</h2>
                <button className="removeBtn" onClick={()=>Remove(item)}>
                  Remove
                </button>
              </div>
            )
          })
        }
      </div>

    </div>
  )
}
export default App


