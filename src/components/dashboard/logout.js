export const deleteToken=(navigate,setLoginStatus,setUserLogo)=>{
    localStorage.removeItem("jwt_token")
    navigate("/")
    setLoginStatus(false)
    setUserLogo(null)
}   