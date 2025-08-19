import { useState } from "react";

function App() {
  const [data, setData] = useState({
    name: "Kevin",
    address: {
      city: "Rajkot",
      country: "India",
    },
  });

  const handleChange = (val) => {
    // data.name = val
    setData({ ...data, name: val });
  };

  const handleChangeCity = (val) => {
    // data.address.city = val
    // console.log(data);

    setData({ ...data, address: { ...data.address, city: val } });
  };

  const handleChangeCountry = (val) => {
    setData({ ...data, address: { ...data.address, country: val } });
  };

  return (
    <>
      <h1>Hello</h1>
      <br />
      <input
        onChange={(e) => handleChange(e.target.value)}
        type="text"
        placeholder="name"
        name="name"
        id="name"
      />
      <input
        onChange={(e) => handleChangeCity(e.target.value)}
        type="text"
        name="city"
        id="city"
        placeholder="city"
      />
      <input
        onChange={(e) => handleChangeCountry(e.target.value)}
        type="text"
        name="country"
        id="country"
        placeholder="country"
      />
      <br />
      <br />
      <h2>Name: {data.name}</h2>
      <h2>City: {data.address.city}</h2>
      <h2>Country: {data.address.country}</h2>
    </>
  );
}

export default App;
