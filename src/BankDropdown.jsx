function BankDropdown({nationalityCode, changeBank}){
    const data = {
        "ID": [
          {"code":"BMRIIDJA","name":"Bank Mandiri"},
          {"code":"BNINIDJA","name":"Bank Negara Indonesia (BNI)"},
          {"code":"BRINIDJA","name":"Bank Rakyat Indonesia (BRI)"}
        ],
        "SG": [
          {"code":"DBSSSGSG","name":"DBS Bank"},
          {"code":"OCBCSGSG","name":"OCBC Bank"},
          {"code":"UOVBSGSG","name":"UOB Bank"}
        ],
        "US": [
          {"code":"CITIUS33","name":"Citibank NA"},
          {"code":"BOFAUS3N","name":"Bank of America"},
          {"code":"CHASUS33","name":"JPMorgan Chase"}
        ],
        "JP": [
          {"code":"BOTKJPJT","name":"MUFG Bank"},
          {"code":"SMBCJPJT","name":"Sumitomo Mitsui Banking"},
          {"code":"MHBKJPJT","name":"Mizuho Bank"}
        ],
        "AU": [
          {"code":"CTBAAU2S","name":"Commonwealth Bank"},
          {"code":"NATAAU33","name":"National Australia Bank"},
          {"code":"WPACAU2S","name":"Westpac"}
        ],
        "IN": [
          {"code":"SBININBB","name":"State Bank of India"},
          {"code":"ICICINBB","name":"ICICI Bank"},
          {"code":"HDFCINBB","name":"HDFC Bank"}
        ],
        "GB": [
          {"code":"BARCGB22","name":"Barclays"},
          {"code":"LOYDGB2L","name":"Lloyds Bank"},
          {"code":"NWBKGB2L","name":"NatWest"}
        ]
      }
      ;
       
    let options = [];
    Object.keys(data).forEach(key => {
        //console.log(`Key: ${key}, Value: ${data[key]}`);
        const item = data[key];
        //console.log(item);
        if(key === nationalityCode){
            item.forEach((itembank)=>{
                console.log(itembank)
                options.push(<option key={itembank.code} >{itembank.name}</option>)
            })
            
        }
    });
      
    
    return (<div>
        <select onChange={(e)=>{
            changeBank(e.target.value);
        }}>
            {options}
        </select>
    </div>);
}
export default BankDropdown
