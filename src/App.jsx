import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NationalityDropdown from './NationalityDropdown'
import BankDropdown from './BankDropdown';
import Modal from './Modal';
const nationalityCodes = [
  {"code":"ID","name":"Indonesia","currencyCode":"IDR","currencyName":"Rupiah"},
   {"code":"SG","name":"Singapore","currencyCode":"SGD","currencyName":"Singapore Dollar"},
   {"code":"US","name":"United States","currencyCode":"USD","currencyName":"US Dollar"},
   {"code":"JP","name":"Japan","currencyCode":"JPY","currencyName":"Japanese Yen"},
   {"code":"AU","name":"Australia","currencyCode":"AUD","currencyName":"Australian Dollar"},
   {"code":"IN","name":"India","currencyCode":"INR","currencyName":"Indian Rupee"},
   {"code":"GB","name":"United Kingdom","currencyCode":"GBP","currencyName":"Pound Sterling"}
 ];
 
function App() {
  const [nationality, setNationality] = useState('');
  const [bank, setBank] = useState('');
  const [noRek, setNoRek] = useState('');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const changeNationality = (selectedNationality) =>{
    console.log(selectedNationality);
    setNationality(selectedNationality)
  }

  const changeBank = (selectedBank) =>{
    console.log('bank', selectedBank);
    setBank(selectedBank);
  }

  const handleSubmit = (e) =>{
    e.preventDefault();
    console.log('submit');
    console.log('bank',bank);
    console.log('notes',notes);
  }

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Negara Tujuan</label>
          <NationalityDropdown changeNationality={changeNationality} nationalityCodes={nationalityCodes} />
        </div>  

        <div className="form-group">
          <label>Bank {nationality}</label>
          {nationality && <BankDropdown nationalityCode={nationality} changeBank={changeBank} />}
        </div>  
        <div className="form-group">
          <label>No Rekening</label>
          <input type="number"  onChange={(e)=>{
            setNoRek(e.target.value);
          }}/>
        </div>

        <div className="form-group">
          <label>Jumlah Transfer</label>
          <input type="number"  onChange={(e)=>{
            setAmount(e.target.value);
          }}/>
        </div>
        <p>No Rek: {noRek}</p>

        <div className="form-group">
          <label>Notes</label>
          <input type="text"  onChange={(e)=>{
            setNotes(e.target.value);
          }}/>
        </div>
          <button type="submit">Save</button>
        </form>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
      <p>Transfer Summary<br />
Country        : {nationality && nationality.code}<br />
Bank           : DBS Bank (DBSSSGSG)<br />
Account Number : 1234567890<br />
Amount         : 1,000,000 SGD<br />
Notes:  testing
</p>
        <button onClick={closeModal}>Close</button>
      </Modal>
    </>
  )
}

export default App
