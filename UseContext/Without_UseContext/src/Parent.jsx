import Children from "./Children";

function Parent({count})
{
    return(
    <>
      <Children count={count}></Children>
    </>
    );
}

export default Parent;