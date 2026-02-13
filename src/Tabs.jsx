import { useState } from 'react'
import './tabs.css'

const tabsArray = [
  {key: 0, tabTitle: 'Dashboard', tabContentArray: [{cardKey: 0, data:'Dashboar content.'}]},
  {key: 1, tabTitle: 'Tab 1', tabContentArray: [{cardKey: 0, data:'Lorem ipsum dolor.'}, {cardKey: 1, data: 'Lorem ipsum sit.'}, {cardKey: 2, data: 'Lorem ipsum sit.'}]},
  {key: 2, tabTitle: 'Tab 2', tabContentArray: [{cardKey: 0, data:'Lorem ipsum dolor.'}, {cardKey: 1, data: 'Lorem ipsum sit.'}, {cardKey: 2, data: 'Lorem ipsum.'}, {cardKey: 3, data: 'Lorem sit.'}]},
  {key: 3, tabTitle: 'Tab 3', tabContentArray: [{cardKey: 0, data:'Lorem ipsum dolor.'}, {cardKey: 1, data: 'Lorem ipsum sit.'}]},
]

function Tabs() {
  let arrayLen = tabsArray.length

  function toggleHandler(index) {
    setToggleState(index)
    //console.log(index)
  }

  function addTabHandler(arrayLen) {
    //setToggleState(tabsArray.length())
    tabsArray.push({key: arrayLen, tabTitle: `Tab ${arrayLen}`, tabContentArray: [{cardKey: 0, data: `Content nuevo ${arrayLen}`}]})
    setToggleState(arrayLen)
    //console.log(arrayLen)
  }

  const [toggleState, setToggleState] = useState(0)

  return (
    <div className='container'>
      
      <div className='bloc-tabs'>
        {tabsArray.map(tab => (
          <div key={tab.key} className={toggleState === tab.key ? 'tabs active-tab':'tabs'} onClick={() => toggleHandler(tab.key)}> {tab.tabTitle} </div>
        ))}
        <div className={'tabs'} onClick={() => addTabHandler(arrayLen)}> + </div>
      </div>
      
      <div className='content-tabs'>
        {tabsArray.map(content => (
          <div key={content.key} className={toggleState === content.key ? 'content active-content':'content invisible-content'}>
            <h2>{content.tabTitle}</h2>
            <hr />

            {content.tabContentArray.map(contenido => (
              <>
                <p>Card {contenido.cardKey}</p>
                <p key={contenido.cardKey}> {contenido.data} </p>
              </>
            ))}
          </div>
        ))}

      </div>
    </div>
  )
}

export default Tabs;