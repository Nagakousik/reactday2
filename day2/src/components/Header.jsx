export default function Header(props){
    return(
        <>
          <div class="box">
              <h1 class="head">
                Welcome {props.name} your age is {props.age} and your are from {props.address}.
              </h1>
          </div>
        </>
    )
}