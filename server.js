const express=require("express");
const bodyParser=require("body-parser");
const app=express();
app.use(bodyParser.json());

const FULL_NAME="john_doe";
const DOB="17091999";
const EMAIL="john@xyz.com";
const ROLL_NUMBER="ABCD123";

function altcapsrev(str){
  let reversed=str.split("").reverse().join("");
  let result="";
  for(let i=0;i<reversed.length;i++){
    result+=i%2===0?reversed[i].toUpperCase():reversed[i].toLowerCase();
  }
  return result;
}

app.post("/bfhl",(req,res)=>{
  try{
    const data=req.body.data;
    if(!Array.isArray(data)){
      return res.status(400).json({is_success:false,message:"Invalid input, 'data' must be an array"});
    }
    let even=[],odd=[],alphabets=[],special=[],sum=0,alphaConcat="";
    data.forEach((item)=>{
      if(/^-?\d+$/.test(item)){
        let num=parseInt(item,10);
        sum+=num;
        num%2===0?even.push(item.toString()):odd.push(item.toString());
      }else if(/^[a-zA-Z]+$/.test(item)){
        alphabets.push(item.toUpperCase());
        alphaConcat+=item;
      }else{
        special.push(item);
      }
    });
    const concatString=altcapsrev(alphaConcat);
    res.status(200).json({
      is_success:true,
      user_id:`${FULL_NAME.toLowerCase()}_${DOB}`,
      email:EMAIL,
      roll_number:ROLL_NUMBER,
      odd_numbers:odd,
      even_numbers:even,
      alphabets:alphabets,
      special_characters:special,
      sum:sum.toString(),
      concat_string:concatString
    });
  }catch(err){
    res.status(500).json({is_success:false,message:"Server error",error:err.message});
  }
});

app.get("/",(req,res)=>{res.send("BFHL API is running ");});

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{console.log(`Server running on port ${PORT}`);});