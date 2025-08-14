import React from "react";
import "./UserActivityTable.css";

const UserActivityTable = ({
  interactions = [],
  screenshots = [],
  webHistory = [],
}) => {
  // Fonction pour formater proprement les dates
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return isNaN(date) ? "-" : date.toLocaleString();
  };

  return (
    <div className="user-activity-wrapper">
      {/* Section Interactions */}
      <section>
        <h2 className="user-activity-title">Interactions</h2>
        <div className="user-activity-table-container">
          <table className="user-activity-table">
            <thead>
              <tr>
                <th className="user-activity-th user-activity-th-border">
                  Type
                </th>
                <th className="user-activity-th">Date</th>
              </tr>
            </thead>
            <tbody>
              {interactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={2}
                    className="user-activity-td user-activity-empty"
                  >
                    Aucune interaction trouvée.
                  </td>
                </tr>
              ) : (
                interactions.map((item) => (
                  <tr key={item._id}>
                    <td className="user-activity-td user-activity-td-border">
                      {item.type}
                    </td>
                    <td className="user-activity-td">
                      {formatDate(item.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section Captures d'écran */}
      <section>
        <h2 className="user-activity-title">Captures d’écran</h2>
        <div className="user-activity-table-container">
          <table className="user-activity-table">
            <thead>
              <tr>
                <th className="user-activity-th user-activity-th-border">
                  Image
                </th>
                <th className="user-activity-th">Date</th>
              </tr>
            </thead>
           <tbody>
  {screenshots.length === 0 ? (
    <tr>
      <td colSpan={2} className="user-activity-td user-activity-empty">
        Aucune capture trouvée.
      </td>
    </tr>
  ) : (
    screenshots.map((s) => {
      const previewUrl = `https://drive.google.com/file/d/${s.filePath}/preview`;

      return (
        <tr key={s._id}>
          <td className="user-activity-td user-activity-td-border">
            <iframe
              src={previewUrl}
              width="300"
              height="200"
              style={{ border: "none", borderRadius: "8px" }}
              title={`Capture ${s._id}`}
              allow="autoplay"
            ></iframe>
          </td>
          <td className="user-activity-td">
            {formatDate(s.createdAt)}
          </td>
        </tr>
      );
    })
  )}
</tbody>

          </table>
        </div>
      </section>
    


      {/* Section Historique Web */}

      <section>
        <h2 className="user-activity-title">Historique Web</h2>
        <div className="user-activity-table-container user-web-horizontal">
          {webHistory.length === 0 ? (
            <div className="user-activity-td user-activity-empty">
              Aucun historique trouvé.
            </div>
          ) : (
            <>
              <div className="web-row">
                {webHistory.map((item) => (
                  <div key={item._id} className="web-cell">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="user-activity-link"
                    >
                      {item.url}
                    </a>
                  </div>
                ))}
              </div>
              <div className="web-row">
                {webHistory.map((item) => (
                  <div key={item._id} className="web-cell">
                    {formatDate(item.createdAt)}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default UserActivityTable;
