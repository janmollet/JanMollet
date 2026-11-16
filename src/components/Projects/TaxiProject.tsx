
import taxiReport from "../../../public/projects/Taxi_Tip.pdf"

function TaxiProject() {
  return (
    <section className="project-detail">
      <div className="container">

        {/* PROJECT HEADER */}

        <div className="row">
          <div className="col">
            <h1 className="project-title">
              Predicting Taxi Driver Tips
              <span>Using NYC Green Taxi Data</span>
            </h1>
          </div>

          <div className="col center_vertically">
            <a
              className="project-button"
              href={taxiReport}
              download
            >
              DOWNLOAD THE FULL REPORT
              <i className="bi bi-download"></i>
            </a>
          </div>
        </div>

        <hr className="project-divider" />

        {/* PROJECT AT A GLANCE */}

        <div className="project-overview">

          <h3 className="section-titles-projects">
            PROJECT AT A GLANCE
          </h3>

          <p className="justify-paragraph">
            Can we predict how much a taxi passenger will tip?
            Using NYC Green Taxi trip data, this project explores
            passenger, trip, and socioeconomic factors to develop
            a K-Nearest Neighbors regression model for tip prediction.
          </p>

          <div className="row text-center project-stats">

            <div className="col-md-4">
              <h2>3,986</h2>
              <p>Initial trip records</p>
            </div>

            <div className="col-md-4">
              <h2>1,405</h2>
              <p>Final modeling observations</p>
            </div>

            <div className="col-md-4">
              <h2>0.781</h2>
              <p>Lowest MSE (k = 3)</p>
            </div>

          </div>

          <div className="project-workflow">

            <div className="workflow-step">
              <i className="bi bi-database"></i>
              <span>Data Collection</span>
            </div>

            <i className="bi bi-arrow-right"></i>

            <div className="workflow-step">
              <i className="bi bi-funnel"></i>
              <span>Data Preparation</span>
            </div>

            <i className="bi bi-arrow-right"></i>

            <div className="workflow-step">
              <i className="bi bi-cpu"></i>
              <span>KNN Modeling</span>
            </div>

            <i className="bi bi-arrow-right"></i>

            <div className="workflow-step">
              <i className="bi bi-graph-up"></i>
              <span>Evaluation</span>
            </div>

          </div>

        </div>

        <hr className="project-divider" />

        {/* UNDERSTANDING THE DATA */}

        <div className="project-section">

          <h3 className="section-titles-projects">
            UNDERSTANDING THE DATA
          </h3>

          <p className="justify-paragraph">
            The analysis uses NYC Green Taxi trip records containing
            information about individual journeys, including trip
            distance, passenger count, fare amount, payment method,
            pickup and drop-off locations, and tip amount.
          </p>

          <p className="justify-paragraph">
            The main objective was to investigate whether these
            characteristics could help explain and predict tipping
            behavior. In addition to trip-level information, the
            analysis considered geographical and socioeconomic context
            to explore how patterns might vary across the city.
          </p>

          <div className="project-highlight">
            <h4>THE PREDICTION TARGET</h4>
            <p className="justify-paragraph">
              The dependent variable was <strong>tip_amount</strong>,
              representing the recorded tip in US dollars. An important
              consideration is that the dataset records credit card
              tips only, meaning cash tips are not included.
            </p>
          </div>

        </div>

        <hr className="project-divider" />

        {/* DATA PREPARATION AND METHODOLOGY */}

        <div className="project-section">

          <h3 className="section-titles-projects">
            FROM RAW DATA TO PREDICTION
          </h3>

          <p className="justify-paragraph">
            Before developing the predictive model, the dataset
            required several preparation steps. The initial dataset
            contained 3,986 observations and 20 variables. Missing
            values, inconsistent records, and extreme observations
            were examined to improve the quality of the data used
            for modeling.
          </p>

          <div className="row project-methodology">

            <div className="col-md-6">
              <div className="methodology-card">
                <i className="bi bi-clipboard-data"></i>
                <h4>01. Data Cleaning</h4>
                <p>
                  Identified missing values, removed incomplete
                  observations, and filtered implausible trip
                  distances and unusually high tip amounts.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="methodology-card">
                <i className="bi bi-sliders"></i>
                <h4>02. Feature Engineering</h4>
                <p>
                  Prepared numerical and categorical variables,
                  transformed relevant data types, and applied
                  one-hot encoding to categorical features.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="methodology-card">
                <i className="bi bi-diagram-3"></i>
                <h4>03. Model Development</h4>
                <p>
                  Developed a K-Nearest Neighbors regression model
                  to estimate tip amounts based on the characteristics
                  of similar taxi trips.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="methodology-card">
                <i className="bi bi-graph-up-arrow"></i>
                <h4>04. Model Evaluation</h4>
                <p>
                  Compared prediction errors across different values
                  of k using Mean Squared Error (MSE) to identify
                  the best-performing configuration.
                </p>
              </div>
            </div>

          </div>

          <p className="justify-paragraph">
            After preprocessing and encoding, the final dataset
            contained 1,405 observations. It was randomly shuffled
            and divided into training and testing subsets using
            an 80/20 split: 1,124 observations for training and
            281 for testing.
          </p>

        </div>

        <hr className="project-divider" />

        {/* MODEL PERFORMANCE */}

        <div className="project-section">

          <h3 className="section-titles-projects">
            MODEL PERFORMANCE
          </h3>

          <p className="justify-paragraph">
            The K-Nearest Neighbors model was evaluated using
            different values of k, representing the number of
            neighboring observations considered when generating
            a prediction. The model's performance was measured
            using Mean Squared Error (MSE), where lower values
            indicate smaller average squared prediction errors.
          </p>

          <div className="project-highlight">
            <h4>BEST-PERFORMING CONFIGURATION</h4>

            <div className="row text-center project-result">

              <div className="col-6">
                <h2>k = 3</h2>
                <p>Number of neighbors</p>
              </div>

              <div className="col-6">
                <h2>0.781</h2>
                <p>Mean Squared Error</p>
              </div>

            </div>
          </div>

          <p className="justify-paragraph">
            The lowest MSE was achieved at k = 3. The error
            decreased from k = 1 to k = 3, followed by a
            considerable increase at k = 5 and further
            fluctuations as the number of neighbors increased.
            This suggests that the model is sensitive to the
            selection of k.
          </p>

          <p className="justify-paragraph">
            Overall, the results indicate that KNN can capture
            patterns within the dataset and provide reasonable
            predictions for trips with similar characteristics.
            However, its performance should be interpreted
            cautiously, particularly when applying the model
            to new trips or datasets with different distributions.
          </p>

        </div>

        <hr className="project-divider" />

        {/* CONCLUSION */}

        <div className="project-section">

          <h3 className="section-titles-projects">
            KEY TAKEAWAYS
          </h3>

          <p className="justify-paragraph">
            This project provided an opportunity to apply the
            data science workflow to a real-world transportation
            dataset, from data exploration and preparation to
            predictive modeling and evaluation.
          </p>

          <p className="justify-paragraph">
            While KNN achieved its lowest error at k = 3,
            further validation and comparison with alternative
            approaches, such as decision trees and linear
            regression, would help assess its generalizability
            and strengthen confidence in future predictions.
          </p>

        </div>

        <hr className="project-divider" />

      </div>

      {/* COMPONENT CSS */}

      <style>{`

        .project-overview {
          margin: 35px 0;
        }

        .project-section {
          margin: 35px 0;
        }

        .project-stats {
          margin: 30px 0;
        }

        .project-stats h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .project-stats p {
          font-size: 0.9rem;
          opacity: 0.75;
        }

        .project-workflow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin: 35px 0;
          flex-wrap: wrap;
        }

        .workflow-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          flex: 1;
        }

        .workflow-step i {
          font-size: 1.8rem;
        }

        .workflow-step span {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .project-highlight {
          margin: 25px 0;
          padding: 25px;
          border-radius: 10px;
          background: rgba(8, 103, 210, 0.07);
        }

        .project-highlight h4 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .project-result {
          margin: 20px 0 0;
        }

        .project-result h2 {
          font-size: 2rem;
          font-weight: 700;
        }

        .project-result p {
          font-size: 0.9rem;
          opacity: 0.75;
        }

        .project-methodology {
          margin-top: 25px;
          margin-bottom: 25px;
          row-gap: 20px;
        }

        .methodology-card {
          height: 100%;
          padding: 25px;
          border: 1px solid rgba(128, 128, 128, 0.2);
          border-radius: 10px;
          transition: transform 0.2s ease;
        }

        .methodology-card:hover {
          transform: translateY(-4px);
        }

        .methodology-card i {
          font-size: 1.8rem;
          margin-bottom: 15px;
          display: inline-block;
        }

        .methodology-card h4 {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .methodology-card p {
          font-size: 0.9rem;
          line-height: 1.6;
          opacity: 0.8;
          margin-bottom: 0;
        }

        @media (max-width: 576px) {

          .project-workflow {
            gap: 20px;
          }

          .project-workflow > i {
            display: none;
          }

          .workflow-step {
            flex: 0 0 40%;
          }

          .project-highlight {
            padding: 18px;
          }

          .methodology-card {
            padding: 20px;
          }

        }

      `}</style>

    </section>
  );
}

export default TaxiProject;
