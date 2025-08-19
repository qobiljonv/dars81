import Card from "./Card";

function Deserts({ deserts }) {
  console.log(deserts);
  return (
    <div style={{ display: "flex", flexDirection: "column", width: "70%" }}>
      <h1 className="title">Desserts</h1>
      <div className="desert__container">
        <div className="deserts">
          {deserts.map((desert) => {
            return <Card key={desert.id} desert={desert} />;
          })}
        </div>
      </div>
    </div>
  );
}

export default Deserts;
