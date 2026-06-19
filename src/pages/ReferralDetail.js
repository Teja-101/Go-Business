import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { FiArrowLeft, FiUser, FiMail, FiBriefcase, FiCalendar, FiDollarSign } from 'react-icons/fi';

const ReferralDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReferralDetail = async () => {
      try {
        const token = Cookies.get('jwt_token');
        // Using a dynamic URL mirroring the API structure
        const response = await fetch(`https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) throw new Error('Failed to fetch details');
        const result = await response.json();
        setReferral(result.data);
      } catch (err) {
        setError('Could not load specific data from API. Loading fallback details.');
        // Fallback to match our previous mock data array in Dashboard
        const mockDatabase = {
          '1': { id: '1', name: 'Ananya Rao', email: 'ananya@example.com', service: 'Premium Tech', status: 'Active', date: '2026-05-12', earnings: '$150.00', notes: 'Client onboarded successfully. First month payment cleared.' },
          '2': { id: '2', name: 'Bhavesh Kumar', email: 'bhavesh@example.com', service: 'Standard Growth', status: 'Pending', date: '2026-05-14', earnings: '$0.00', notes: 'Awaiting initial contract signature.' },
          '3': { id: '3', name: 'Chaitanya Reddy', email: 'chaitanya@example.com', service: 'Enterprise SaaS', status: 'Active', date: '2026-05-15', earnings: '$300.00', notes: 'Annual plan selected. Partner bonus applied.' },
        };
        setReferral(mockDatabase[id] || null);
      } finally {
        setLoading(false);
      }
    };

    fetchReferralDetail();
  }, [id]);

  if (loading) return <div style={styles.centerText}>Loading details...</div>;
  if (!referral && !loading) return <div style={styles.centerText}>Referral not found.</div>;

  return (
    <div style={styles.wrapper}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>
        <FiArrowLeft style={{ marginRight: '8px' }} /> Back to Dashboard
      </button>

      {error && <p style={styles.alertBar}>{error}</p>}

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h2 style={styles.title}>Referral Information</h2>
          <span style={referral.status === 'Active' ? styles.statusActive : styles.statusPending}>
            {referral.status}
          </span>
        </div>

        <div style={styles.grid}>
          <div style={styles.infoGroup}>
            <FiUser style={styles.icon} />
            <div>
              <label style={styles.label}>Full Name</label>
              <p style={styles.value}>{referral.name}</p>
            </div>
          </div>

          <div style={styles.infoGroup}>
            <FiMail style={styles.icon} />
            <div>
              <label style={styles.label}>Email Address</label>
              <p style={styles.value}>{referral.email}</p>
            </div>
          </div>

          <div style={styles.infoGroup}>
            <FiBriefcase style={styles.icon} />
            <div>
              <label style={styles.label}>Service Tier</label>
              <p style={styles.value}>{referral.service}</p>
            </div>
          </div>

          <div style={styles.infoGroup}>
            <FiCalendar style={styles.icon} />
            <div>
              <label style={styles.label}>Date Referred</label>
              <p style={styles.value}>{referral.date}</p>
            </div>
          </div>

          <div style={styles.infoGroup}>
            <FiDollarSign style={styles.icon} />
            <div>
              <label style={styles.label}>Earnings Generated</label>
              <p style={styles.value}>{referral.earnings}</p>
            </div>
          </div>
        </div>

        <div style={styles.notesSection}>
          <label style={styles.label}>Additional Notes</label>
          <p style={styles.notesText}>{referral.notes}</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: { padding: '24px', maxWidth: '800px', margin: '0 auto' },
  backBtn: { display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', fontSize: '16px', fontWeight: '600', marginBottom: '24px', padding: '0' },
  centerText: { textAlign: 'center', padding: '40px', fontSize: '18px', color: '#666' },
  alertBar: { padding: '12px', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  card: { backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '32px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '16px', marginBottom: '24px' },
  title: { fontSize: '24px', fontWeight: '700', color: '#1a1d20' },
  statusActive: { padding: '6px 12px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px', fontSize: '14px', fontWeight: '600' },
  statusPending: { padding: '6px 12px', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '4px', fontSize: '14px', fontWeight: '600' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' },
  infoGroup: { display: 'flex', alignItems: 'flex-start', gap: '12px' },
  icon: { color: '#6c757d', fontSize: '20px', marginTop: '2px' },
  label: { fontSize: '13px', color: '#6c757d', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px', display: 'block' },
  value: { fontSize: '16px', color: '#212529', fontWeight: '500' },
  notesSection: { backgroundColor: '#f8f9fa', padding: '16px', borderRadius: '6px', border: '1px solid #e9ecef' },
  notesText: { fontSize: '15px', color: '#495057', lineHeight: '1.5' }
};

export default ReferralDetail;