const BASE = "http://localhost:4000/api";

async function main() {
  const response = await fetch(`${BASE}/auth/login`,{
    method:'POST',
    headers:{
        "Content-type":"application/json"
    },
    body:JSON.stringify({
        email:"",
    password:""

    })
  })
  if(!response.ok){
    throw new Error(`Error HTTP: ${response.status}`)
  }

  const json =( await response.json()) as {data: {token:string}}
  const token = json.data.token
  
  const body ={
  "resourceId": 1,
 "startsAt": "2027-03-23T10:00:00.000Z",
"endsAt":   "2027-03-23T12:00:00.000Z",
}

const results = await Promise.all(
  Array.from({ length: 10 }, () =>
    fetch(`${BASE}/reservations`, {
      method: "POST",
      headers: 
      { 'Content-Type' :'application/json',
        'Authorization': `Bearer ${token}`,
      
    },
    body: JSON.stringify(body),
  }),
  ),
);
  const resumen = results.map(r => r.status)

  console.log(resumen)
}
main();