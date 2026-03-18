export const generateToken=(payload)=>{
    const {id,teachername}= payload
    return "anjhfuehwbifu."+teachername.slice(0,3)+"."+id+"."+Math.round(Math.random()*10000)
}