import "./App.css";
import { useState, useEffect, useRef } from "react";
// import로 모두 type만 가져오는 경우
// import type { ReactNode } from "react";

function App() {
  /**
   * setter의 역할은 state의 값을 변경시키면서 컴포넌트의 리렌더를 발생시키는데 있다.
   */
  let countVar = 0;
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  /**
   * 값을 참조할 땐 언제나 current 속성을 참조해야 한다.
   * 객체 요소(dom 포함)를 값으로 가지고 있는 경우 리렌더가 일어나도 객체의 참조 주소가 변경되지 않는다.
   */
  const countRef = useRef(0);

  function increment() {
    // 가급적 setter를 사용할 땐 외부 getter를 참조하지 않고 콜백 방식으로 사용
    setCount((prev) => prev + 1);
  }

  function incrementRef() {
    countRef.current++;
    countVar++;
    console.log("countRef.current", countRef.current);
    console.log("countVar", countVar);
  }

  /**
   * useEffect
   * useEffect(callback, dependencies)
   * dependencies: 상태를 추적하기 위한 배열 (무조건 상태만 들어갈 수 있다.)
   * dependencies가 빈 배열인 경우, 컴포넌트가 처음 렌더링될 때만 실행된다.
   * dependencies가 빈 배열이 아닌 경우, 상태의 변경이 일어날 때마다 콜백을 실행한다.
   */
  useEffect(() => {
    console.log("App component mounted");
  }, []);

  useEffect(() => {
    console.log("App component updated");
    console.log("countRef.current", countRef.current);
    console.log("countVar", countVar);
  }, [count]);

  useEffect(() => {
    console.log("App component ref updated");
  }, [countRef.current]);

  useEffect(() => {
    return () => {
      console.log("App component destroyed");
    };
  }, []);

  return (
    <>
      {isVisible && <CountBox count={count} />}
      <button onClick={increment}>increment</button>
      <button onClick={incrementRef}>incrementRef</button>
      <button onClick={() => setIsVisible(!isVisible)}>button toggle</button>
    </>
  );
}

interface CountBoxProps {
  count: number;
}

/**
 * 컴포넌트의 props에는 기본적으로 children 속성은 항시 가지고 있다.
 */
function CountBox({ count }: CountBoxProps) {
  useEffect(() => {
    console.log("CountBox component mounted");
  }, []);

  useEffect(() => {
    console.log("CountBox component updated");
  }, [count]);

  useEffect(() => {
    return () => {
      console.log("CountBox component destroyed");
    };
  }, []);

  return <p>{count}</p>;
}

export default App;
