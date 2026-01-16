/**
 * Station Controller
 * Handles railway station management
 */

// Demo data
let stations = [
  {
    id: 'station_001',
    name: 'Central Station',
    city: 'Mumbai',
    state: 'Maharashtra',
    code: 'CST',
    platformCount: 18,
    restaurants: 12,
    isActive: true,
    coordinates: { lat: 18.9676, lng: 72.8194 }
  },
  {
    id: 'station_002',
    name: 'Delhi Central',
    city: 'Delhi',
    state: 'Delhi',
    code: 'DLI',
    platformCount: 16,
    restaurants: 8,
    isActive: true,
    coordinates: { lat: 28.6353, lng: 77.2250 }
  }
];

const getStations = (req, res) => {
  res.status(200).json({
    status: 'success',
    total: stations.length,
    data: stations
  });
};

const getStationById = (req, res) => {
  const { id } = req.params;
  const station = stations.find(s => s.id === id);

  if (!station) {
    return res.status(404).json({
      status: 'error',
      message: 'Station not found'
    });
  }

  res.status(200).json({
    status: 'success',
    data: station
  });
};

const createStation = (req, res) => {
  const { name, city, state, code, platformCount } = req.body;

  if (!name || !city || !code) {
    return res.status(400).json({
      status: 'error',
      message: 'Missing required fields'
    });
  }

  const newStation = {
    id: 'station_' + Date.now(),
    name,
    city,
    state,
    code,
    platformCount,
    restaurants: 0,
    isActive: true,
    coordinates: { lat: 0, lng: 0 }
  };

  stations.push(newStation);

  res.status(201).json({
    status: 'success',
    message: 'Station created successfully',
    data: newStation
  });
};

const updateStation = (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const stationIndex = stations.findIndex(s => s.id === id);

  if (stationIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Station not found'
    });
  }

  stations[stationIndex] = {
    ...stations[stationIndex],
    ...updates,
    id: stations[stationIndex].id
  };

  res.status(200).json({
    status: 'success',
    message: 'Station updated successfully',
    data: stations[stationIndex]
  });
};

module.exports = {
  getStations,
  getStationById,
  createStation,
  updateStation
};
