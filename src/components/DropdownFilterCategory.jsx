import { Dropdown,DropdownItem } from "flowbite-react"


export default function DropdownFilterCategory({onClickAction}){
    return(
    <Dropdown label="Ordinal"  dismissOnClick={false} color="alternative">
      <DropdownItem onClick={() => onClickAction ('harga-termurah')}>Lowest Price</DropdownItem>
      <DropdownItem onClick={()=> onClickAction ('harga-termahal')}>Highest Price</DropdownItem>
      <DropdownItem onClick={()=> onClickAction ('alfabet-menurun')}>Sort A to Z</DropdownItem>
      <DropdownItem onClick={()=> onClickAction ('alfabet-meningkat')}>Sort Z to A</DropdownItem>
    </Dropdown>
    )
}