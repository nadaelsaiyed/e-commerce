import React from 'react'
import styleTeam from "./team.module.css"
import team1 from "../home/images/team-1.jpg"
import team2 from "../home/images/team-2.jpg"
import team3 from "../home/images/team-3.jpg"
import team4 from "../home/images/team-4.jpg"
export default function team() {
  return (
    <div>
          <div className={styleTeam.container}>
              <h2>Team Members</h2>
              <p>Lorem ipsum dolor sit amet conse ctetu.</p>
              <div className={styleTeam.row}>
                  <div className={styleTeam.column}>
                      <div className={styleTeam.image}>
                          <img src={team1} alt="team1" />
                      </div>
                      <div className={styleTeam.content}>
                          <h4>Mr.Mike Banding</h4>
                          <p>Manager</p>
                      </div>
                  </div>
                  <div className={styleTeam.column}>
                      <div className={styleTeam.image}>
                          <img src={team2} alt="team2" />
                      </div>
                      <div className={styleTeam.content}>
                          <h4>Mr.Mike Banding</h4>
                          <p>Manager</p>
                      </div>
                  </div>
                  <div className={styleTeam.column}>
                      <div className={styleTeam.image}>
                          <img src={team3} alt="team3" />
                      </div>
                      <div className={styleTeam.content}>
                          <h4>Mr.Mike Banding</h4>
                          <p>Manager</p>
                      </div>
                  </div>
                  <div className={styleTeam.column}>
                      <div className={styleTeam.image}>
                          <img src={team4} alt="team4" />
                      </div>
                      <div className={styleTeam.content}>
                          <h4>Mr.Mike Banding</h4>
                          <p>Manager</p>
                      </div>
                  </div>

              </div>
              </div>
    </div>
  )
}
