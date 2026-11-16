import intersection_diagram from '../../assets/Roxbury_Project/intersection_diagram.png'
import intersection_real from '../../assets/Roxbury_Project/roxbuRy_intersection.png'
import volume_counts from '../../assets/Roxbury_Project/traffic_volume.png'
import signal_2018 from '../../assets/Roxbury_Project/signal_2018.png'
import signal_2025 from '../../assets/Roxbury_Project/signal_2025.png'
import pdf_report_intersection from "../../../public/projects/ROXBURY_CROSSING.pdf"
import zero_point_nine from '../../assets/Roxbury_Project/0.9.webp'
import one_point_three from '../../assets/Roxbury_Project/1.3.webp'
import one_point_five_point_nine from '../../assets/Roxbury_Project/1.5_0.9.webp'
import optimized from '../../assets/Roxbury_Project/optimized.webp'

function IntersectionProject() {
  return (

        <section className="project-detail">
      <div className="container">
      <div className='row'>
        <div className='col'>
          <h1 className="project-title">
            Roxbury Crossing
            <span>Intersection Analysis</span>
          </h1>
        </div>

          <div className='col center_vertically'>
            <a className='project-button'
            href={pdf_report_intersection}
            download
            >DOWNLOAD THE FULL REPORT

              <i className="bi bi-download"></i>
            
            </a>
            </div>
      </div>
        <hr className="project-divider" />

        <h3 className="section-titles-projects"> ABSTRACT</h3>
        <p className='justify-paragraph'>

                Traffic congestion in <b>Boston</b> significantly impacts daily commutes, air quality,
                and urban mobility. This study analyzes <b>traffic delays and levels of service (LOS)</b>
                at the <b>Roxbury Crossing</b> intersection using simulation models. Signal timing is also
                optimized based on simulation inputs and outputs to reduce average delays. The
                analysis was performed using <b>Synchro and Vistro</b>, incorporating traffic volume data
                from 2018 and signal timing plans from both 2018 and 2025. Since the available traf-
                fic counts may not reflect current conditions, a <b>sensitivity analysis</b> was conducted
                using three different volume scenarios. This approach evaluates how changes in
                traffic volumes across different lanes affect overall intersection performance.
        </p>

        <h3 className="section-titles-projects"> INTERSECTION LOCATION AND DIAGRAM</h3>

        <p className='justify-paragraph'>The intersection of Tremont Street, Columbus Avenue, and Malcolm X Boulevard in
            Roxbury Crossing, Boston, is a major transit hub that facilitates the movement of daily
            commuters, residents, and commercial traffic. The Roxbury Crossing intersection is surrounded by several schools, colleges, and a bus
              station:
        </p>

            <ul>
              <li>
                  Northeastern University
              </li>
              <li>
                  Roxbury Community College
              </li>
              <li>
                  Fenway High School
              </li>
               <li>
                  Boston Adult High School
              </li>
               <li>
                  James P. Middle School
              </li>
               <li>
                  Nubian (Bus Station)
              </li>
            </ul>
  <p>A diagram of the intersection is also provided to clarify its geometry and lane configurations. 
          Green arrows indicate incoming traffic (entering the intersection), 
          while red arrows indicate outgoing traffic (exiting the intersection).</p>
            
  <div className='row'>

          <div className='col'>
                <img className='image_projects' src={intersection_real} alt="intersection_real" />
        </div>
        < div className='col'>
        <img className='image_projects' src={intersection_diagram} alt="intersection_diagram" />
        </div>
    </div>
        
        <h3 className="section-titles-projects_minimal"> TRAFFIC VOLUME COUNT AND SIGNAL TIME 2018 AND 2025</h3>

        <p>The traffic volume counts per lane were collected in 2018 and the signal time in 2018 were collected in 2018 and 2025 to adjust the signal time to the 
          actual traffic conditions. Since we could not find traffic volume data for 2025, we used the 2018 data as a proxy.</p>
        <div className='margin_top_defined'>
            <h4  className='text-center'> Traffic Volume Count</h4>
            <img className='image_projects' src={volume_counts} alt="volume_counts" />
        </div>

        <div className='row margin_top_defined'>

          <div className='col'>
            <h4  className='text-center'> Signal Time in 2018</h4>
              <img src={signal_2018} alt="signal_2018" />
          </div>

          <div className='col'>
            <h4 className='text-center'>Signal Time in 2025</h4>
              <img src={signal_2025} alt="signal_2025" />
          </div>
        </div>

        <h3 className="section-titles-projects"> SENSITIVITY ANALYSIS</h3>
<p>The first step was to optimize the actual signal timing in 2025 based on the traffic volume counts of 2018 to improve the intersection's performance.
  Afterward, a sensitivity analysis was conducted to evaluate how changes in traffic volumes across different lanes affect the overall intersection performance. We used a different
   multiplier for each scenario to simulate various traffic conditions. The results of the sensitivity analysis are presented below, showing the optimized signal time and the corresponding average delays for each scenario.</p>

      <div className="container">
  <div className="row">
    <div className="col">
      <img className='image_projects_grid' src={optimized} alt="optimized" />
      <h2 className='floating-title'>OPTIMIZED SIGNAL TIME</h2>
    </div>
    <div className="col">
      <img className='image_projects_grid' src={zero_point_nine} alt="zero_point_nine" />
      <h2 className='floating-title'>0.9</h2>
    </div>
    <div className="w-100"></div>
    <div className="col">
      <img className='image_projects_grid' src={one_point_three} alt="one_point_three" />
      <h2 className='floating-title'>1.3</h2>
    </div>
    <div className="col">
      <img className='image_projects_grid' src={one_point_five_point_nine} alt="one_point_five_point_nine" />
      <h2 className='floating-title'>1.5 NB/SB and 0.9 EB/WB</h2>
    </div>
  </div>
</div>

<h3 className="section-titles-projects"> CONCLUSIONS</h3>
<p>Focusing on maximizing signal timing to enhance operational efficiency, this paper offered
a thorough assessment of the Roxbury Crossing junction. Important results indicate
that using the suggested signal timing changes caused a 10.8% decrease in delay and
raised the intersection’s Level of Service from grade F to E. These findings verify that,
even under complicated traffic patterns, focused signal timing improvements can greatly
reduce congestion and enhance performance.
Apart from the obvious advantages, this study emphasizes the need for ongoing monitoring and adaptive signal control. Particularly along the Northbound and Southbound
approaches, the sensitivity study showed how rapidly performance could decline under
fluctuating demand. These results support including data-driven updates and adaptive
signal control techniques to guarantee the intersection keeps operating effectively as conditions change.
</p>

      </div>


    </section>
  );

}

export default IntersectionProject;