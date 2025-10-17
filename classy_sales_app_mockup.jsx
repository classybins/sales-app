import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import jsPDF from 'jspdf';
import logo from '/classy-junk-logo.png';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', loads: '', hours: '', crew: '', distance: '', markup: '' });
  const [quote, setQuote] = useState(null);

  const handleCalculate = () => {
    const { loads, hours, crew, distance, markup } = form;
    const base = (parseFloat(loads || 0) * 150) + (parseFloat(hours || 0) * parseFloat(crew || 1) * 35) + (parseFloat(distance || 0) * 2);
    const total = base * (1 + parseFloat(markup || 0) / 100);
    setQuote(total.toFixed(2));
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const classyBlue = '#102A71';
    const classyNavy = '#001840';
    const classyYellow = '#F5C400';

    // Header background
    doc.setFillColor(16, 42, 113);
    doc.rect(0, 0, 210, 25, 'F');

    // Logo and header text
    try {
      doc.addImage(logo, 'PNG', 170, 5, 25, 15);
    } catch (e) {
      // Skip if logo not available in build
    }
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text('Classy Junk Removal', 15, 17);

    // Contact info under header
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text('706-413-9955  |  doswald@classybins.com  |  www.ClassyJunkRemoval.com', 15, 22);

    // Customer Info
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text('Customer Information:', 15, 40);
    doc.text(`Name: ${form.name}`, 20, 48);
    doc.text(`Phone: ${form.phone}`, 20, 55);
    doc.text(`Email: ${form.email}`, 20, 62);
    doc.text(`Address: ${form.address}`, 20, 69);

    // Job Details
    doc.text('Job Details:', 15, 85);
    doc.text(`Loads: ${form.loads}`, 20, 93);
    doc.text(`Man Hours: ${form.hours}`, 20, 100);
    doc.text(`Crew Members: ${form.crew}`, 20, 107);
    doc.text(`Distance to Landfill: ${form.distance} miles`, 20, 114);
    doc.text(`Markup: ${form.markup}%`, 20, 121);

    // Quote total
    doc.setFontSize(14);
    doc.setTextColor(16, 42, 113);
    doc.text(`Estimated Total: $${quote}`, 15, 140);

    // Divider line
    doc.setDrawColor(245, 196, 0);
    doc.setLineWidth(0.8);
    doc.line(15, 145, 195, 145);

    // Footer text
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('Thank you for choosing Classy Junk Removal – Stay Classy!', 15, 155);

    doc.save(`ClassyQuote_${form.name || 'Customer'}.pdf`);
  };

  const classyBlue = '#102A71';
  const classyNavy = '#001840';
  const classyYellow = '#F5C400';

  return (
    <div className="min-h-screen bg-[#FFFDF0] p-4 font-[Norwester]">
      {screen === 'home' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center text-center mt-20">
          <img src="/classy-junk-logo.png" alt="Classy Junk Removal" className="w-52 mb-6" />
          <h1 className={`text-2xl font-bold mb-8`} style={{ color: classyNavy }}>Classy Junk Removal</h1>
          <Button onClick={() => setScreen('new')} style={{ backgroundColor: classyBlue }} className="text-white text-lg px-8 py-4 rounded-2xl shadow-md mb-4">New Quote</Button>
          <Button onClick={() => setScreen('history')} style={{ backgroundColor: classyYellow }} className="text-black text-lg px-8 py-4 rounded-2xl shadow-md">View Past Quotes</Button>
        </motion.div>
      )}

      {screen === 'new' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className={`text-xl font-bold mb-4`} style={{ color: classyNavy }}>New Quote</h2>
          <Card className="p-4 bg-white shadow-lg rounded-2xl">
            <CardContent>
              <h3 className={`font-bold mb-2`} style={{ color: classyBlue }}>Customer Info</h3>
              <div className="grid gap-2">
                <Input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
                <Input placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
                <Input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
                <Input placeholder="Address" onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>

              <h3 className={`font-bold mt-6 mb-2`} style={{ color: classyBlue }}>Job Details</h3>
              <div className="grid gap-2">
                <Input placeholder="Number of Loads" onChange={e => setForm({ ...form, loads: e.target.value })} />
                <Input placeholder="Man Hours" onChange={e => setForm({ ...form, hours: e.target.value })} />
                <Input placeholder="Crew Members" onChange={e => setForm({ ...form, crew: e.target.value })} />
                <Input placeholder="Distance to Landfill (miles)" onChange={e => setForm({ ...form, distance: e.target.value })} />
                <Input placeholder="Markup %" onChange={e => setForm({ ...form, markup: e.target.value })} />
              </div>

              <Button onClick={handleCalculate} style={{ backgroundColor: classyBlue }} className="mt-6 text-white w-full py-3 rounded-xl">Calculate Quote</Button>
              {quote && (
                <div className="mt-4 text-center text-lg font-bold" style={{ color: classyNavy }}>
                  Estimated Total: ${quote}
                </div>
              )}

              <Button onClick={() => setScreen('home')} variant="outline" style={{ borderColor: classyBlue, color: classyBlue }} className="mt-6 w-full">Back to Home</Button>
              {quote && (
                <Button onClick={handleExportPDF} style={{ backgroundColor: classyYellow, color: classyNavy }} className="mt-3 w-full font-bold py-3 rounded-xl">Export as PDF</Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {screen === 'history' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className={`text-xl font-bold mb-4`} style={{ color: classyNavy }}>Past Quotes</h2>
          <Card className="p-4 bg-white shadow-lg rounded-2xl">
            <CardContent>
              <p className="text-gray-500">(Mockup only) - This screen will show saved customer quotes from the cloud database.</p>
              <Button onClick={() => setScreen('home')} variant="outline" style={{ borderColor: classyBlue, color: classyBlue }} className="mt-6 w-full">Back to Home</Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
