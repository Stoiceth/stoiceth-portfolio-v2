#include <iostream>
#include <string>
#include <cmath>
#include <iomanip>
using namespace std;
int main() {
    const int MAX = 100;
    string pName;
    double volume[MAX], rate, totalVol = 0;
    int count;
    cout << "--- Concrete Volume and Cost Estimator ---" << endl;
    cout << "Enter Project Name: ";
    getline(cin, pName);
    if (pName.compare("") == 0) pName = "Untitled Project";
    cout << "Enter concrete cost per cubic meter (P): ";
    cin >> rate;
    cout << "How many structures to calculate? (Max 100): ";
    cin >> count;
    if (count > MAX) count = MAX;
    for (int i = 0; i < count; i++){
        char type;
        cout << "\nStructure #" << (i + 1) << " Type - [S]lab or [C]olumn: ";
        cin >> type;
        if (type == 's' || type == 'S') {
            double l, w, h;
            cout << "Enter Length, Width, and Height in meter (m)." << endl;
            cout << "Length: ";
            cin >> l;
            cout << "Width: ";
            cin >> w;
            cout << "Heigh: ";
            cin >> h;
            volume[i] = l * w * h;
        } else
        if (type == 'c' || type == 'C'){
            double r, h;
            cout << "Enter Radius and Height in meter (m)." << endl;
            cout << "Radius: ";
            cin >> r;
            cout << "Height: ";
            cin >> h;
            volume[i] = M_PI * pow(r, 2) * h;
        } else {
            volume[i] = 0.0;
            cout << "Invalid. Volume set to 0" << endl;
        }
    }
    string header = " FINAL REPORT: " + pName;
    cout << fixed << setprecision(2);
    cout << "\n========================================\n" << header << "\n========================================\n";
    for (int i = 0; i < count; i++){
        cout << "Structure " << (i + 1) << " Volume: " << setw(10) << volume[i] << " m^3" << endl;
        totalVol += volume[i];
    }
    cout << "----------------------------------------" << endl;
    cout << "Total Volume:       " << setw(10) << totalVol << " m^3" << endl;
    cout << "Total Cost:          P" << setw(8) << totalVol * rate;
    cout << "\n========================================\n";
    return 0;
}
