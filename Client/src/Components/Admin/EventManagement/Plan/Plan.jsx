import { useEffect } from "react";

import Table10Pers from "./Table/Table10Pers";

import { useValue } from "../../../../Context/ContextProvider";
import { getChaises } from "../../../../actions/chaise";

import "./Plan.css";

function Plan(props) {

  const {
    state: { chaises = [] },
    dispatch
  } = useValue();

  useEffect(() => {
    if (!Array.isArray(chaises) || chaises.length === 0) {
        // console.log("Chargement des chaises...");
        getChaises(dispatch); // Appel à l'API pour charger les chaises
    }
}, [dispatch, chaises]);

const groupedArray = Array.from({ length: Math.ceil(chaises?.length / 10) }, (_, index) =>
  chaises?.slice(index * 10, index * 10 + 10).reverse()
);

// console.log(groupedArray);
  let rang24Left = [1, 2, 3];
  let rang24Right = [4, 5, 6];
  let rang12Left = [49, 50, 51];
  let rang12Right = [54, 55, 56];
  let rang8Midle = [52, 53];
  function rang24Tab(tab) {
    for (let i = 0; i < 7; i++) {
      tab.push(tab[0] + 6 * (i + 1));
      tab.push(tab[1] + 6 * (i + 1));
      tab.push(tab[2] + 6 * (i + 1));
    }
  }
  function rang12Tab(tab) {
    for (let i = 0; i < 3; i++) {
      tab.push(tab[0] + 8 * (i + 1));
      tab.push(tab[1] + 8 * (i + 1));
      tab.push(tab[2] + 8 * (i + 1));
    }
  }
  function rang8Tab(tab) {
    for (let i = 0; i < 3; i++) {
      tab.push(tab[0] + 8 * (i + 1));
      tab.push(tab[1] + 8 * (i + 1));
    }
  }
  rang24Tab(rang24Left);
  rang24Tab(rang24Right);
  rang12Tab(rang12Left);
  rang12Tab(rang12Right);
  rang8Tab(rang8Midle);

  return (
    <>
      <div className="room DG">
        <div id="buf1" className="buffet">
          Buffet
        </div>
        <div id="buf2" className="buffet">
          Buffet
        </div>
        <div id="scn" className="scene">
          Scene
        </div>
        <div id="sect1" className="DG secteur1">
          <div id="buf3" className="buffet">
            Buffet
          </div>
          <Table10Pers
            TableNumber="81"
            checkActivity={groupedArray.reverse()[80]}
          />
        </div>
        <div id="sect2" className="DG secteur2">
          <Table10Pers
            TableNumber="84"
            checkActivity={groupedArray[83]}
          />
          <div id="buf4" className="buffet">
            Buffet
          </div>
        </div>
        <div id="tbl1" className="DG tbl1">
          {rang24Left.map((val, index) => (
            <Table10Pers
              key={val + index}
              TableNumber={val}
              checkActivity={groupedArray[val-1]}
            />
          ))}
        </div>
        <div id="tbl2" className="DG tbl1">
          {rang24Right.map((val, index) => (
            <Table10Pers
              key={val + index}
              TableNumber={val}
              checkActivity={groupedArray[val-1]}
            />
          ))}
        </div>
        <div id="tbl3" className="DG tbl2">
          {rang12Left.map((val, index) => (
            <Table10Pers
              key={val + index}
              TableNumber={val}
              checkActivity={groupedArray[val-1]}
            />
          ))}
        </div>
        <div id="tbl4" className="DG tbl2">
          {rang12Right.map((val, index) => (
            <Table10Pers
              key={val + index}
              TableNumber={val}
              checkActivity={groupedArray[val-1]}
            />
          ))}
        </div>
        <div id="tbl5" className="DG tbl3">
          {rang8Midle.map((val, index) => (
            <Table10Pers
              key={val + index}
              TableNumber={val}
              checkActivity={groupedArray[val-1]}
            />
          ))}
        </div>
        <div id="tbl6" className="DG tbl4">
          {[82, 83].map((val, index) => (
            <Table10Pers
              key={val + index}
              TableNumber={val}
              checkActivity={groupedArray[val-1]}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Plan;
