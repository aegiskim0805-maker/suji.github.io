import React, { useState, useEffect } from 'react';

const SIZE = 15;

const GomokuPortfolio = () => {
  const [board, setBoard] = useState(Array(SIZE).fill(null).map(() => Array(SIZE).fill(null)));
  const [isBlackTurn, setIsBlackTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [lastMove, setLastMove] = useState(null); // 마지막 수 강조를 위한 상태

  // [수정] 승리 판별 로직 (성능 최적화 버전)
  const checkWinner = (row, col, color, currentBoard) => {
    const directions = [
      [[0, 1], [0, -1]], [[1, 0], [-1, 0]], 
      [[1, 1], [-1, -1]], [[1, -1], [-1, 1]]
    ];
    return directions.some(dir => {
      let count = 1;
      dir.forEach(([dr, dc]) => {
        let nr = row + dr, nc = col + dc;
        while (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && currentBoard[nr][nc] === color) {
          count++; nr += dr; nc += dc;
        }
      });
      return count >= 5;
    });
  };

  const handleClick = (r, c) => {
    if (board[r][c] || winner) return; // 에러 방지: 이미 돌이 있거나 게임 종료 시 차단

    const newBoard = board.map(row => [...row]);
    const color = isBlackTurn ? 'B' : 'W';
    newBoard[r][c] = color;
    
    setBoard(newBoard);
    setLastMove({ r, c });

    if (checkWinner(r, c, color, newBoard)) {
      setWinner(color);
    } else if (newBoard.flat().every(cell => cell !== null)) {
      setWinner('Draw'); // [수정] 무승부 판정 추가
    } else {
      setIsBlackTurn(!isBlackTurn);
    }
  };

  return (
    <div className="portfolio-container">
      {/* 메뉴 링크 검토 부분 */}
      <nav style={{ marginBottom: '20px', display: 'flex', gap: '15px' }}>
        <a href="#about">About Me</a>
        <a href="https://github.com/your-id/gomoku" target="_blank" rel="noreferrer">GitHub</a>
        <a href="#tech-stack">Tech Stack</a>
      </nav>

      <div className="game-status">
        {winner === 'Draw' ? "무승부입니다!" : 
         winner ? `🎉 승리: ${winner === 'B' ? '흑' : '백'}!` : 
         `차례: ${isBlackTurn ? '흑 (●)' : '백 (○)'}`}
      </div>

      <div className="board" style={{ display: 'grid', gridTemplateColumns: `repeat(${SIZE}, 30px)` }}>
        {board.map((row, r) => row.map((col, c) => (
          <div key={`${r}-${c}`} onClick={() => handleClick(r, c)} className="cell">
            {col && <div className={`stone ${col === 'B' ? 'black' : 'white'} ${lastMove?.r === r && lastMove?.c === c ? 'last' : ''}`} />}
          </div>
        )))}
      </div>

      <button onClick={() => window.location.reload()}>다시 시작</button>
    </div>
  );
};

export default GomokuPortfolio;
