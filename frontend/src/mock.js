// Mock data for ARBite landing page

export const mockLeads = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@restaurant.com',
    companyName: 'The Golden Fork',
    phone: '+1234567890',
    message: 'Interested in AR menus for my fine dining restaurant',
    createdAt: '2025-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@cafebistro.com',
    companyName: 'Cafe Bistro',
    phone: '+1234567891',
    message: 'Want to see a demo of AR menu technology',
    createdAt: '2025-01-14T14:20:00Z'
  }
];

// Mock function to simulate lead submission
export const submitLead = async (leadData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate successful submission
  return {
    success: true,
    data: {
      id: Date.now().toString(),
      ...leadData,
      createdAt: new Date().toISOString()
    }
  };
};
