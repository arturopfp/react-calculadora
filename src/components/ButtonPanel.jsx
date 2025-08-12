import Button from './Button';

function ButtonPanel({ onButtonClick }) {
  return (
    <div className="button-panel">
      <Button value="AC" onClick={onButtonClick} className="function" />
      <Button value="+/-" onClick={onButtonClick} className="function" />
      <Button value="%" onClick={onButtonClick} className="function" />
      <Button value="/" onClick={onButtonClick} className="operator" />

      <Button value="7" onClick={onButtonClick} />
      <Button value="8" onClick={onButtonClick} />
      <Button value="9" onClick={onButtonClick} />
      <Button value="*" onClick={onButtonClick} className="operator" />

      <Button value="4" onClick={onButtonClick} />
      <Button value="5" onClick={onButtonClick} />
      <Button value="6" onClick={onButtonClick} />
      <Button value="-" onClick={onButtonClick} className="operator" />

      <Button value="1" onClick={onButtonClick} />
      <Button value="2" onClick={onButtonClick} />
      <Button value="3" onClick={onButtonClick} />
      <Button value="+" onClick={onButtonClick} className="operator" />

      <Button value="0" onClick={onButtonClick} className="zero" />
      <Button value="." onClick={onButtonClick} />
      <Button value="=" onClick={onButtonClick} className="operator" />
    </div>
  );
}

export default ButtonPanel;