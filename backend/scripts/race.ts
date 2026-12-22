const BASE = "http://localhost:4000/api";

async function main() {
  const response = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      email: "",
      password: "",
    }),
  });
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const json = (await response.json()) as { data: { token: string } };
  const token = json.data.token;

  const body = {
    resourceId: 10,
    startsAt: "2027-07-01T10:00:00.000Z",
    endsAt: "2027-07-01T12:00:00.000Z",
  };

  const reservation = await fetch(`${BASE}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!reservation.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  // const results = await Promise.all(
  //   Array.from({ length: 50 }, () =>
  //     fetch(`${BASE}/reservations`, {
  //       method: "POST",
  //       headers:
  //       { 'Content-Type' :'application/json',
  //         'Authorization': `Bearer ${token}`,

  //     },
  //     body: JSON.stringify(body),
  //   }),
  //   ),
  // );

const created = (await reservation.json()) as { data: { id: number } };
const id = created.data.id;  const results = await Promise.all(
    Array.from({ length: 10 }, () =>
      fetch(`${BASE}/reservations/${id}/cancel`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    ),
  );
  // const first = results[0]

  // console.log(first.status, await first.clone().json());

  const resumen = results.map((r) => r.status);

  console.log(resumen);
}
main();
