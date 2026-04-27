import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Download, Printer } from "lucide-react";

const timeSlots = [
  "09:00 - 09:45",
  "09:45 - 10:30",
  "10:30 - 11:15",
  "11:15 - 11:30", // Break
  "11:30 - 12:15",
  "12:15 - 01:00",
  "01:00 - 02:00", // Lunch
  "02:00 - 02:45",
  "02:45 - 03:30",
];

const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Simple timetable data for Class 10 (Peshawar) using only the requested subjects
const timetableData: Record<
  string,
  { subject: string; type: "theory" | "break" | "lunch" }
> = {
  Monday: [
    { subject: "Mutalae Quran-e-Hakeem", type: "theory" },
    { subject: "Islamiyat", type: "theory" },
    { subject: "English", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Mathematics", type: "theory" },
    { subject: "Physics", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Chemistry", type: "theory" },
    { subject: "Urdu", type: "theory" },
  ],
  Tuesday: [
    { subject: "Mathematics", type: "theory" },
    { subject: "Physics", type: "theory" },
    { subject: "Chemistry", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Biology", type: "theory" },
    { subject: "English", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Pakistan Studies", type: "theory" },
    { subject: "Urdu", type: "theory" },
  ],
  Wednesday: [
    { subject: "Mutalae Quran-e-Hakeem", type: "theory" },
    { subject: "Islamiyat", type: "theory" },
    { subject: "Pakistan Studies", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Mathematics", type: "theory" },
    { subject: "Biology", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "English", type: "theory" },
    { subject: "Urdu", type: "theory" },
  ],
  Thursday: [
    { subject: "Mathematics", type: "theory" },
    { subject: "Physics", type: "theory" },
    { subject: "Chemistry", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Biology", type: "theory" },
    { subject: "English", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Pakistan Studies", type: "theory" },
    { subject: "Urdu", type: "theory" },
  ],
  Friday: [
    { subject: "Mutalae Quran-e-Hakeem", type: "theory" },
    { subject: "Islamiyat", type: "theory" },
    { subject: "English", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Mathematics", type: "theory" },
    { subject: "Physics", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Chemistry", type: "theory" },
    { subject: "Pakistan Studies", type: "theory" },
  ],
  Saturday: [
    { subject: "Revision (Mathematics)", type: "theory" },
    { subject: "Revision (Science)", type: "theory" },
    { subject: "English", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Urdu", type: "theory" },
    { subject: "Pakistan Studies", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Islamiyat", type: "theory" },
    { subject: "Mutalae Quran-e-Hakeem", type: "theory" },
  ],
};

const getSubjectColor = (type: string) => {
  switch (type) {
    case "theory":
      return "bg-primary/10 text-primary border-primary/20";
    case "break":
      return "bg-muted text-muted-foreground border-muted";
    case "lunch":
      return "bg-muted text-muted-foreground border-muted";
    default:
      return "bg-muted text-muted-foreground border-muted";
  }
};

export default function Timetable() {
  const handlePrint = () => {
    const timetableTable = document.querySelector(".overflow-x-auto table");

    if (!timetableTable) {
      alert("Timetable not found. Please try again.");
      return;
    }

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print the timetable.");
      return;
    }

    const styles = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          margin: 0;
          padding: 20px;
          background: white;
          color: #1f2937;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 12px;
        }
        
        .header h1 {
          font-size: 28px;
          font-weight: 700;
          margin: 0 0 10px 0;
        }
        
        .header p {
          font-size: 16px;
          margin: 5px 0;
          opacity: 0.9;
        }
        
        .badges {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-top: 15px;
        }
        
        .badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
        }
        
        .timetable-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          margin-bottom: 30px;
        }
        
        .timetable-header {
          background: #f8fafc;
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .timetable-header h2 {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 5px 0;
          color: #1f2937;
        }
        
        .timetable-header p {
          color: #6b7280;
          margin: 0;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        
        th {
          background: #f1f5f9;
          padding: 15px;
          text-align: left;
          font-weight: 600;
          color: #1f2937;
          border-bottom: 2px solid #e2e8f0;
          min-width: 120px;
        }
        
        td {
          padding: 12px;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: top;
        }
        
        .time-cell {
          background: #f8fafc;
          font-weight: 500;
          color: #374151;
        }
        
        .subject-card {
          background: #eff6ff;
          border: 1px solid #dbeafe;
          border-radius: 8px;
          padding: 12px;
          margin: 2px;
        }
        
        .subject-name {
          font-weight: 600;
          color: #1e40af;
        }
        
        .break-cell {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 12px;
          text-align: center;
          color: #6b7280;
          font-weight: 500;
        }
        
        @media print {
          body { padding: 0; }
          .header { background: #f3f4f6 !important; color: #1f2937 !important; }
          .timetable-container { box-shadow: none; border: 1px solid #d1d5db; }
        }
      </style>
    `;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Class 10 Timetable</title>
          <meta charset="utf-8">
        </head>
        <body>
          ${styles}
          
          <div class="header">
            <h1>Class 10 Timetable</h1>
            <p>Weekly schedule for Class 10 students in Peshawar.</p>
            <div class="badges">
              <span class="badge">School Hours: 09:00 AM - 03:30 PM</span>
            </div>
          </div>
          
          <div class="timetable-container">
            <div class="timetable-header">
              <h2>Weekly Schedule</h2>
              <p>All subjects are shown directly in the table.</p>
            </div>
            
            ${timetableTable.outerHTML}
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding: 20px; color: #6b7280; border-top: 1px solid #e5e7eb;">
            <p>Downloaded from Student Portal • Date: ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    printWindow.onload = function () {
      setTimeout(() => {
        printWindow.print();
        setTimeout(() => printWindow.close(), 1000);
      }, 500);
    };
  };

  const handleDownload = () => {
    const timetableTable = document.querySelector(".overflow-x-auto table");

    if (!timetableTable) {
      alert("Timetable not found. Please try again.");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Class 10 Timetable</title>
          <meta charset="utf-8">
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
            
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              margin: 0;
              padding: 20px;
              background: white;
              color: #1f2937;
            }
            
            .header {
              text-align: center;
              margin-bottom: 30px;
              padding: 20px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              border-radius: 12px;
            }
            
            .header h1 {
              font-size: 28px;
              font-weight: 700;
              margin: 0 0 10px 0;
            }
            
            .header p {
              font-size: 16px;
              margin: 5px 0;
              opacity: 0.9;
            }
            
            .badges {
              display: flex;
              justify-content: center;
              gap: 15px;
              margin-top: 15px;
            }
            
            .badge {
              background: rgba(255, 255, 255, 0.2);
              padding: 8px 16px;
              border-radius: 20px;
              font-size: 14px;
              font-weight: 500;
            }
            
            .timetable-container {
              background: white;
              border-radius: 12px;
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
              overflow: hidden;
              margin-bottom: 30px;
            }
            
            .timetable-header {
              background: #f8fafc;
              padding: 20px;
              border-bottom: 1px solid #e2e8f0;
            }
            
            .timetable-header h2 {
              font-size: 20px;
              font-weight: 600;
              margin: 0 0 5px 0;
              color: #1f2937;
            }
            
            .timetable-header p {
              color: #6b7280;
              margin: 0;
            }
            
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 14px;
            }
            
            th {
              background: #f1f5f9;
              padding: 15px;
              text-align: left;
              font-weight: 600;
              color: #1f2937;
              border-bottom: 2px solid #e2e8f0;
              min-width: 120px;
            }
            
            td {
              padding: 12px;
              border-bottom: 1px solid #f1f5f9;
              vertical-align: top;
            }
            
            .time-cell {
              background: #f8fafc;
              font-weight: 500;
              color: #374151;
            }
            
            .subject-card {
              background: #eff6ff;
              border: 1px solid #dbeafe;
              border-radius: 8px;
              padding: 12px;
              margin: 2px;
            }
            
            .subject-name {
              font-weight: 600;
              color: #1e40af;
            }
            
            .break-cell {
              background: #f9fafb;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 12px;
              text-align: center;
              color: #6b7280;
              font-weight: 500;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Class 10 Timetable</h1>
            <p>Weekly schedule for Class 10 students in Peshawar.</p>
            <div class="badges">
              <span class="badge">School Hours: 09:00 AM - 03:30 PM</span>
            </div>
          </div>
          
          <div class="timetable-container">
            <div class="timetable-header">
              <h2>Weekly Schedule</h2>
              <p>All subjects are shown directly in the table.</p>
            </div>
            
            ${timetableTable.outerHTML}
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding: 20px; color: #6b7280; border-top: 1px solid #e5e7eb;">
            <p>Downloaded from Student Portal • Date: ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "class-10-timetable.html";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Class 10 Timetable
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Simple weekly timetable for Class 10 students in Peshawar.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-2 text-xs sm:text-sm">
            <Badge variant="outline" className="w-fit">
              <Clock className="h-3 w-3 mr-1" />
              School Hours: 09:00 AM - 03:30 PM
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      {/* Timetable with original-style layout (no subject click dialog) */}
      <Card className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 backdrop-blur-sm border shadow-card overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border-b">
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Clock className="h-5 w-5 text-blue-600" />
            <span className="text-lg sm:text-xl">Weekly Schedule</span>
          </CardTitle>
          <CardDescription className="text-blue-700/80 text-sm sm:text-base">
            All subjects are visible directly in the table. No extra popups.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gradient-to-r from-blue-100/50 to-indigo-100/50">
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[100px] sm:min-w-[120px]">
                    Time
                  </th>
                  {weekDays.map((day) => (
                    <th
                      key={day}
                      className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[120px] sm:min-w-[160px]"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, timeIndex) => (
                  <tr
                    key={time}
                    className="border-b hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="p-2 sm:p-4 font-semibold text-xs sm:text-sm bg-gradient-to-r from-blue-50/80 to-indigo-50/80 text-blue-800">
                      {time}
                    </td>
                    {weekDays.map((day) => {
                      const classData =
                        timetableData[day as keyof typeof timetableData][
                          timeIndex
                        ];
                      const isBreak =
                        classData.type === "break" || classData.type === "lunch";

                      return (
                        <td
                          key={`${day}-${timeIndex}`}
                          className="p-1 sm:p-2"
                        >
                          {isBreak ? (
                            <div
                              className={`rounded-lg border p-2 sm:p-3 h-full ${getSubjectColor(
                                classData.type
                              )}`}
                            >
                              <div className="font-semibold text-xs sm:text-sm mb-1 text-center">
                                {classData.subject}
                              </div>
                            </div>
                          ) : (
                            <div
                              className={`rounded-lg border p-2 sm:p-3 h-full ${getSubjectColor(
                                classData.type
                              )} shadow-sm`}
                            >
                              <div className="font-semibold text-xs sm:text-sm text-center sm:text-left">
                                {classData.subject}
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}