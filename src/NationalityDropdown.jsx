function NationalityDropdown({changeNationality, nationalityCodes}){
    
    let options = [];
    options = nationalityCodes.map((item)=>{
        return <option key={item.code} value={item.code}>{item.name}</option>
    });   
    return (<div>
        <select onChange={(e)=>{
            changeNationality(e.target.value);
        }}>
            {options}
        </select>
    </div>);
}
export default NationalityDropdown
