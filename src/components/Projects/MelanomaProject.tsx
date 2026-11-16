
import pdf_melanoma from "../../../public/projects/Melanoma.pdf";
import incidence from '../../assets/Melanoma_Project/incidence.png'
import mean_age from '../../assets/Melanoma_Project/mean_age.png'
import fitzpatrick from '../../assets/Melanoma_Project/fitzpatrick.png'
import sun from '../../assets/Melanoma_Project/sun.png'
import hospital from '../../assets/Melanoma_Project/hospital.png'
import bivariate from '../../assets/Melanoma_Project/bivariate.png'
import vulnerability from '../../assets/Melanoma_Project/vulnerability.png'

function MelanomaProject() {
  return (
    <section className="project-detail">
      <div className="container">

        <div className="row">
          <div className="col">
            <h1 className="project-title">
              Melanoma Across Spain
              <span>Spatial Analysis</span>
            </h1>
          </div>

          <div className="col center_vertically">
            <a
              className="project-button"
              href={pdf_melanoma}
              download
            >
              DOWNLOAD THE FULL REPORT
              <i className="bi bi-download"></i>
            </a>
          </div>
        </div>

        <hr className="project-divider" />

        {/* ABSTRACT */}

        <h3 className="section-titles-projects">ABSTRACT</h3>

        <p className="justify-paragraph">
          Spain has one of the highest skin cancer rates in Europe, with
          melanoma, actinic keratosis, and squamous cell carcinoma cases
          rising, largely due to prolonged sun exposure associated with its
          Mediterranean climate and increasing UV exposure. Although melanoma
          ranks 14th among the most common cancers in Spain, its incidence
          has steadily increased since 2003, rising from 12 to 15.1 cases
          per 100,000 women and from 12 to 15.4 cases per 100,000 men [1].
          While previous research has examined melanoma mortality across
          Spanish provinces, this study focuses on melanoma incidence from
          a spatial perspective, exploring the demographic, environmental,
          socioeconomic, and healthcare-related factors that may influence
          its geographical distribution.
        </p>

        <p className="justify-paragraph">
          The primary objective is to identify spatial patterns and potential
          correlations between melanoma incidence and the following risk
          factors and explanatory variables:
        </p>

        <ul>
          <li><strong>Demographic factors:</strong> Average age, gender, and immigration.</li>
          <li><strong>Ethnicity and skin type:</strong> Skin phototypes classified according to the Fitzpatrick scale [3].</li>
          <li><strong>Genetic factors:</strong> Genetic predisposition to melanoma.</li>
          <li><strong>Individual risk factors:</strong> Number of nevi (moles) and immunosuppression.</li>
          <li><strong>Environmental factors:</strong> Sun exposure, geographical location, and UV index.</li>
          <li><strong>Socioeconomic factors:</strong> Average income.</li>
          <li><strong>Healthcare accessibility:</strong> Proximity and network accessibility to hospitals and healthcare facilities specializing in cancer treatment.</li>
        </ul>

        <p className="justify-paragraph">
          While some individual risk factors may be difficult to represent
          spatially due to data limitations, they will be considered where
          information is available. The methodology combines R for data
          collection, cleaning, and storage with ArcGIS for spatial analysis
          and healthcare network accessibility assessment.
        </p>

        <hr className="project-divider" />

        {/* PROJECT OVERVIEW */}

        <h3 className="section-titles-projects">PROJECT OVERVIEW</h3>

        <p className="justify-paragraph">
          The analysis is structured around three main stages: mapping
          melanoma incidence and its potential influencing factors,
          evaluating hospital accessibility through GIS network analysis,
          and developing a weighted vulnerability index to identify
          provinces that may require greater attention in prevention
          and healthcare planning.
        </p>

        {/* 01 - MELANOMA DISTRIBUTION */}

        <h4 className="section-titles-projects">
          MAPPING MELANOMA ACROSS SPAIN
        </h4>

        <p className="justify-paragraph">
          The initial analysis examines the geographical distribution of
          melanoma cases across Spain's 50 provinces. To ensure meaningful
          comparisons, absolute case numbers are converted into incidence
          rates per 100,000 inhabitants. The results reveal that the highest
          incidence rates are concentrated in north-western Spain,
          highlighting geographical patterns that would not be apparent
          from absolute case numbers alone.
        </p>

        <div className="row">
          <div className="col-12">
            {/* IMAGE PLACEHOLDER: Melanoma incidence map */}
            <figure>
              <img
                src={incidence}
                className="image-projects"
                alt="Melanoma incidence per 100,000 inhabitants across Spain"
              />
              <figcaption>
                Melanoma incidence per 100,000 inhabitants across Spanish provinces.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 02 - RISK FACTORS */}

        <h4 className="section-titles-projects">
          EXPLORING THE FACTORS BEHIND MELANOMA INCIDENCE
        </h4>

        <p className="justify-paragraph">
          To better understand these geographical differences, several
          demographic, environmental, and socioeconomic variables are
          mapped and compared across provinces. These include average
          age and income, skin phototypes according to the Fitzpatrick
          classification, and annual hours of sunlight. By visualizing
          these variables individually and comparing their spatial
          distributions, the analysis provides a broader understanding
          of the factors associated with melanoma incidence.
        </p>

        <div className="row">
          <div className="col-md-6">
            {/* IMAGE PLACEHOLDER: Age and income */}
            <figure>
              <img
                src={mean_age}
                className="img-fluid"
                alt="Mean age and annual income across Spain"
              />
              <figcaption>
                Mean age and annual income by province.
              </figcaption>
            </figure>
          </div>

          <div className="col-md-6">
            {/* IMAGE PLACEHOLDER: Skin phototype */}
            <figure>
              <img
                src={fitzpatrick}
                className="img-fluid"
                alt="Distribution of Fitzpatrick skin phototypes"
              />
              <figcaption>
                Geographical distribution of skin phototypes.
              </figcaption>
            </figure>
          </div>

          <div className="col-md-12">
            {/* IMAGE PLACEHOLDER: Sun exposure */}
            <figure>
              <img
                src={sun}
                className="img-fluid"
                alt="Annual hours of sunlight by province"
              />
              <figcaption>
                Annual hours of sunlight across Spanish provinces.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 03 - NETWORK ANALYSIS */}

        <h4 className="section-titles-projects">
          GIS NETWORK ANALYSIS: HOSPITAL ACCESSIBILITY
        </h4>

        <p className="justify-paragraph">
          A network analysis evaluates hospital coverage across Spain.
          Hospitals with at least 100 beds and classified as general or
          oncology facilities are selected. Using ArcGIS Online's
          driving-time network, a 30-minute service area is calculated
          around each facility. The resulting coverage areas are compared
          with provincial population and melanoma incidence data to
          identify regions where high disease incidence coincides with
          limited hospital coverage.
        </p>

        <div className="row">
          <div className="col-md-6">
            {/* IMAGE PLACEHOLDER: Hospital locations */}
            <figure>
              <img
                src={hospital}
                className="img-fluid"
                alt="Hospital locations and 30-minute driving service areas"
              />
              <figcaption>
                Hospital locations and their 30-minute driving service areas.
              </figcaption>
            </figure>
          </div>

          <div className="col-md-6">
            {/* IMAGE PLACEHOLDER: Hospital coverage and melanoma */}
            <figure>
              <img
                src={bivariate}
                className="img-fluid"
                alt="Melanoma incidence and hospital coverage"
              />
              <figcaption>
                Bivariate analysis of melanoma incidence and hospital coverage.
              </figcaption>
            </figure>
          </div>
        </div>

        <p className="justify-paragraph">
          The analysis highlights provinces such as Pontevedra, Ourense,
          Cantabria, Palencia, Ávila, and Cuenca, where relatively high
          melanoma incidence coincides with low hospital coverage.
          These findings suggest potential geographical inequalities
          in access to healthcare, particularly for populations living
          outside major urban centres.
        </p>

        {/* 04 - VULNERABILITY INDEX */}

        <h4 className="section-titles-projects">
          DEVELOPING A WEIGHTED VULNERABILITY INDEX
        </h4>

        <p className="justify-paragraph">
          To integrate the different dimensions of the analysis, a
          weighted vulnerability index is developed. All selected
          variables are normalized on a scale from 0 to 1 using
          min-max scaling and combined according to their assigned
          weights:
        </p>

        <ul>
          <li><strong>Melanoma incidence:</strong> 30%</li>
          <li><strong>Hospital coverage:</strong> 25%</li>
          <li><strong>Hours of sun exposure:</strong> 20%</li>
          <li><strong>Skin phototype:</strong> 10%</li>
          <li><strong>Average age:</strong> 10%</li>
          <li><strong>Average income:</strong> 5%</li>
        </ul>

        <p className="justify-paragraph">
          The resulting index combines melanoma incidence, environmental
          exposure, population characteristics, and healthcare
          accessibility to highlight provinces with potentially greater
          vulnerability. This provides a broader geographical assessment
          and helps identify areas where targeted prevention and
          healthcare strategies may be particularly relevant.
        </p>

        <div className="row">
          <div className="col-12">
            {/* IMAGE PLACEHOLDER: Final vulnerability index */}
            <figure>
              <img
                src={vulnerability}
                className="img-fluid"
                alt="Weighted melanoma vulnerability index across Spain"
              />
              <figcaption>
                Weighted vulnerability index across Spanish provinces.
                Green represents lower vulnerability, while red represents
                higher vulnerability.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 05 - CONCLUSIONS */}

        <h4 className="section-titles-projects">
          CONCLUSIONS AND FUTURE DIRECTIONS
        </h4>

        <p className="justify-paragraph">
          Overall, this project demonstrates how spatial analysis and
          GIS network modelling can be combined to investigate
          geographical inequalities in melanoma incidence and
          healthcare accessibility. The results identify areas where
          multiple vulnerability factors overlap, providing a foundation
          for more targeted prevention strategies and further research.
        </p>

        <p className="justify-paragraph">
          Future improvements include incorporating municipality-level
          data, more detailed transportation networks, UV index
          measurements, gender-specific melanoma incidence, lifestyle
          variables, and melanoma prevalence. Machine learning
          techniques, such as k-Nearest Neighbors (KNN), could also
          be explored to investigate patterns in melanoma mortality.
        </p>

      </div>
    </section>
  );
}

export default MelanomaProject;
