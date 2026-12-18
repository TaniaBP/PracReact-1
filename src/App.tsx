export function  Menu(){
return(
<main className=" flex justify-between py-3 ">
 <div className=" flex justify-center px-3">
   <h2 className="font-light ">Production</h2>
 </div>
<li className="flex gap-2.5 justify-center bg-amber-100  px-8 py-2 rounded-3xl">
  <ul className="bg-white px-4 rounded-2xl py-1 ">Home</ul>
  <ul className="bg-white px-4 rounded-2xl py-1 ">Projects</ul>
  <ul className="bg-white px-4 rounded-2xl py-1 ">Services</ul>
  <ul className="bg-white px-4 rounded-2xl py-1 ">About</ul>
  <ul className="bg-white px-4 rounded-2xl py-1 ">Contact</ul>
</li>

<div className="flex gap-2 py-2 px-3 ">
  <button type="button" className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center font-bold ">+</button>
'  <button type="button" className=" flex justify-between  bg-amber-200 rounded-full items-center  ">
    <h6 className="text-[12px] px-4">Start a Projects</h6>
    <p className="w-7 h-7 bg-white flex items-center justify-center rounded-full  ">+</p>
  </button>
</div>

</main>
  
)
}
export function Primer_Bloque(){

  return(
    <h1>Hola bebe</h1>
  )
}
export default function App() {
  return (
    <div>
    {/* <h1>Hola</h1> */}
    <Menu/>
    <Primer_Bloque/>

    </div>
  )
}

