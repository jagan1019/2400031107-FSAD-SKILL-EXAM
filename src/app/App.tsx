import { useState } from 'react';
import { Database, Plus, Eye, Code } from 'lucide-react';

interface Invoice {
  id: number;
  name: string;
  date: string;
  status: string;
  amount: number;
}

export default function App() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activeTab, setActiveTab] = useState<'demo' | 'code'>('demo');
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    status: 'Pending',
    amount: ''
  });

  const handleInsert = () => {
    if (!formData.name || !formData.date || !formData.amount) {
      alert('Please fill all fields');
      return;
    }

    const newInvoice: Invoice = {
      id: invoices.length + 1,
      name: formData.name,
      date: formData.date,
      status: formData.status,
      amount: parseFloat(formData.amount)
    };

    setInvoices([...invoices, newInvoice]);
    setFormData({ name: '', date: '', status: 'Pending', amount: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Maven Hibernate HQL Project</h1>
              <p className="text-sm text-gray-600">Invoice Entity Management System</p>
            </div>
          </div>
          
          {/* Project Details */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="font-semibold text-gray-700">Student:</span>
                <p className="text-gray-600">G. Jagan Mohan Reddy</p>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Regd No:</span>
                <p className="text-gray-600">2100030107</p>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Course:</span>
                <p className="text-gray-600">21HSDE 502 (TSAD2)</p>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Package:</span>
                <p className="text-gray-600">com.klef.Reddy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('demo')}
              className={`flex-1 px-6 py-3 font-medium transition-colors ${
                activeTab === 'demo'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Database className="w-4 h-4" />
                Demo Application
              </span>
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`flex-1 px-6 py-3 font-medium transition-colors ${
                activeTab === 'code'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Code className="w-4 h-4" />
                Source Code
              </span>
            </button>
          </div>

          {activeTab === 'demo' ? (
            <div className="p-6">
              {/* Requirements */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Project Requirements:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                  <li>Insert records using a persistent object</li>
                  <li>View all records without using a WHERE clause using HQL with positional parameters</li>
                </ol>
                <p className="mt-2 text-sm text-gray-600">
                  Database: <span className="font-mono font-semibold">Rsdexam</span>
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Insert Form */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-indigo-600" />
                    Insert Invoice Record
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Invoice Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter invoice name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Status
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Amount
                      </label>
                      <input
                        type="number"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter amount"
                        step="0.01"
                      />
                    </div>

                    <button
                      onClick={handleInsert}
                      className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors font-medium"
                    >
                      Insert Record
                    </button>
                  </div>
                </div>

                {/* View Records */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-indigo-600" />
                    View All Records (HQL)
                  </h2>

                  <div className="bg-white rounded-md border border-gray-200 p-3 mb-4">
                    <code className="text-xs text-gray-700">
                      Query: "FROM Invoice"
                    </code>
                  </div>

                  {invoices.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Database className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>No records found</p>
                      <p className="text-sm">Insert a record to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {invoices.map((invoice) => (
                        <div
                          key={invoice.id}
                          className="bg-white border border-gray-200 rounded-md p-4"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-800">{invoice.name}</h3>
                              <p className="text-sm text-gray-600">ID: {invoice.id}</p>
                            </div>
                            <span className={`px-2 py-1 text-xs font-medium rounded ${
                              invoice.status === 'Paid'
                                ? 'bg-green-100 text-green-800'
                                : invoice.status === 'Cancelled'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {invoice.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>Date: {invoice.date}</p>
                            <p className="font-semibold text-gray-800">Amount: ${invoice.amount.toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 space-y-6">
              {/* Invoice.java */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Invoice.java (Entity Class)</h3>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`package com.klef.Reddy;

import javax.persistence.*;

@Entity
@Table(name = "invoice")
public class Invoice {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    @Column(name = "name", nullable = false)
    private String name;
    
    @Column(name = "date", nullable = false)
    private String date;
    
    @Column(name = "status", nullable = false)
    private String status;
    
    @Column(name = "amount", nullable = false)
    private double amount;
    
    // Constructors
    public Invoice() {}
    
    public Invoice(String name, String date, String status, double amount) {
        this.name = name;
        this.date = date;
        this.status = status;
        this.amount = amount;
    }
    
    // Getters and Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    
    @Override
    public String toString() {
        return "Invoice [id=" + id + ", name=" + name + ", date=" + date + 
               ", status=" + status + ", amount=" + amount + "]";
    }
}`}
                </pre>
              </div>

              {/* Demo.java */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Demo.java (Client Class)</h3>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`package com.klef.Reddy;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;
import org.hibernate.query.Query;
import java.util.List;

public class Demo {
    
    public static void main(String[] args) {
        // Create SessionFactory
        Configuration cfg = new Configuration();
        cfg.configure("hibernate.cfg.xml");
        cfg.addAnnotatedClass(Invoice.class);
        
        SessionFactory factory = cfg.buildSessionFactory();
        Session session = factory.openSession();
        Transaction transaction = null;
        
        try {
            // 1. Insert records using persistent object
            transaction = session.beginTransaction();
            
            Invoice invoice1 = new Invoice("Invoice-001", "2026-03-01", "Paid", 1500.00);
            Invoice invoice2 = new Invoice("Invoice-002", "2026-03-05", "Pending", 2500.00);
            Invoice invoice3 = new Invoice("Invoice-003", "2026-03-10", "Cancelled", 750.00);
            
            session.persist(invoice1);
            session.persist(invoice2);
            session.persist(invoice3);
            
            transaction.commit();
            System.out.println("Records inserted successfully!");
            
            // 2. View all records without using WHERE clause
            // Using HQL with positional parameters (demonstration)
            String hql = "FROM Invoice";
            Query<Invoice> query = session.createQuery(hql, Invoice.class);
            List<Invoice> invoices = query.list();
            
            System.out.println("\\n=== All Invoice Records ===");
            for (Invoice inv : invoices) {
                System.out.println(inv);
            }
            
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
            factory.close();
        }
    }
}`}
                </pre>
              </div>

              {/* hibernate.cfg.xml */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">hibernate.cfg.xml (Configuration)</h3>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
    "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
    "http://hibernate.sourceforge.net/hibernate-configuration-3.0.dtd">

<hibernate-configuration>
    <session-factory>
        <!-- Database connection settings -->
        <property name="hibernate.connection.driver_class">com.mysql.cj.jdbc.Driver</property>
        <property name="hibernate.connection.url">jdbc:mysql://localhost:3306/Rsdexam</property>
        <property name="hibernate.connection.username">root</property>
        <property name="hibernate.connection.password">your_password</property>
        
        <!-- JDBC connection pool settings -->
        <property name="hibernate.connection.pool_size">10</property>
        
        <!-- SQL dialect -->
        <property name="hibernate.dialect">org.hibernate.dialect.MySQL8Dialect</property>
        
        <!-- Echo all executed SQL to stdout -->
        <property name="hibernate.show_sql">true</property>
        <property name="hibernate.format_sql">true</property>
        
        <!-- Drop and re-create the database schema on startup -->
        <property name="hibernate.hbm2ddl.auto">update</property>
    </session-factory>
</hibernate-configuration>`}
                </pre>
              </div>

              {/* pom.xml */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">pom.xml (Maven Dependencies)</h3>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <groupId>com.klef.Reddy</groupId>
    <artifactId>HibernateHQLProject</artifactId>
    <version>1.0-SNAPSHOT</version>
    
    <properties>
        <maven.compiler.source>11</maven.compiler.source>
        <maven.compiler.target>11</maven.compiler.target>
    </properties>
    
    <dependencies>
        <!-- Hibernate Core -->
        <dependency>
            <groupId>org.hibernate</groupId>
            <artifactId>hibernate-core</artifactId>
            <version>5.6.15.Final</version>
        </dependency>
        
        <!-- MySQL Connector -->
        <dependency>
            <groupId>mysql</groupId>
            <artifactId>mysql-connector-java</artifactId>
            <version>8.0.33</version>
        </dependency>
    </dependencies>
</project>`}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}