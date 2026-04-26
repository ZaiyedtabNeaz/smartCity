const sampleReports = [
  {
    title: "Broken Streetlight",
    description: "The streetlight near my house has been broken for weeks.",
    image: {
      url: "https://c1.staticflickr.com/3/2325/2129108973_650474f5db_b.jpg",
      filename: "reportimage",
    },
    country: "India",
    state: "West Bengal",
    address: "23/A Park Street, Opposite Park Hotel, Kolkata, 700016",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Overflowing Garbage",
    description:
      "The garbage bins in our area are overflowing and not being cleaned regularly.",
    image: {
      url: "https://th.bing.com/th/id/OIP.f7e-AVCX_LsQzQofbPPeygHaE8?rs=1&pid=ImgDetMain",
      filename: "reportimage",
    },
    country: "India",
    state: "Maharashtra",
    address:
      "402, Silver Heights, Near Andheri Station, Andheri East, Mumbai, 400069",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Potholes on Road",
    description:
      "Several potholes have appeared on the main road after the rains, making it difficult for vehicles.",
    image: {
      url: "https://mcmahanlawfirm.com/wp-content/uploads/2015/12/iStock_000056515168_Medium.jpg",
      filename: "reportimage",
    },
    country: "USA",
    state: "California",
    address: "1479 Sunset Blvd, Near Echo Park, Los Angeles, CA 90026",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Water Leakage",
    description:
      "There's a major water leakage in our neighborhood, and it hasn't been fixed for days.",
    image: {
      url: "https://th.bing.com/th/id/OIP.3zgZicRN7zCi_X1F6iQ65AHaEe?rs=1&pid=ImgDetMain",
      filename: "reportimage",
    },
    country: "Canada",
    state: "Ontario",
    address: "320 Queen St W, Near Spadina Ave, Toronto, ON M5V 2A5",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Illegal Dumping",
    description:
      "Someone has been dumping construction waste in an empty plot near my house.",
    image: {
      url: "https://th.bing.com/th/id/OIP.yQ98KvvXpY70FBW8MWND7AHaE8?rs=1&pid=ImgDetMain",
      filename: "reportimage",
    },
    country: "Australia",
    state: "New South Wales",
    address: "123 George St, Near Circular Quay, Sydney, NSW 2000",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Broken Sidewalk",
    description:
      "The sidewalk on the main street is cracked and broken, posing a danger to pedestrians.",
    image: {
      url: "https://th.bing.com/th/id/OIP.hJOe8ufmZsGUPD2NS7CUdAHaE8?rs=1&pid=ImgDetMain",
      filename: "reportimage",
    },
    country: "UK",
    state: "England",
    address: "221B Baker St, Marylebone, London NW1 6XE, UK",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Uncollected Trash",
    description: "Trash has not been collected for the past week in our area.",
    image: {
      url: "https://editorial01.shutterstock.com/preview-440/1322018d/8e4ec438/Shutterstock_1322018d.jpg",
      filename: "reportimage",
    },
    country: "India",
    state: "Karnataka",
    address:
      "5th Floor, 10 MG Road, Next to Trinity Metro Station, Bangalore, 560001",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Faulty Traffic Signal",
    description:
      "The traffic signal at the intersection is malfunctioning and causing traffic jams.",
    image: {
      url: "https://i.tribune.com.pk/media/images/1704621-image-1525718072/1704621-image-1525718072.jpg",
      filename: "reportimage",
    },
    country: "USA",
    state: "Texas",
    address: "150 Congress Ave, Near Texas Capitol, Austin, TX 78701",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Open Manhole",
    description:
      "There’s an open manhole on the road that’s dangerous for pedestrians and vehicles.",
    image: {
      url: "https://thumbs.dreamstime.com/b/open-manhole-old-asphalt-road-open-manhole-old-asphalt-road-147626521.jpg",
      filename: "reportimage",
    },
    country: "India",
    state: "Delhi",
    address:
      "Connaught Place, Block B, Near Rajiv Chowk Metro Station, New Delhi, 110001",
    status: "Pending",
    createdAt: new Date(),
  },
  {
    title: "Blocked Drain",
    description:
      "The drain in front of our house is blocked, causing water to accumulate during rains.",
    image: {
      url: "https://th.bing.com/th/id/OIP.5RKS5PPD3lGPpSKxzEasPwHaE4?rs=1&pid=ImgDetMain",
      filename: "reportimage",
    },
    country: "India",
    state: "Tamil Nadu",
    address:
      "24/7, 3rd Ave, Anna Nagar East, Near Anna Nagar Tower Metro, Chennai, 600102",
    status: "Pending",
    createdAt: new Date(),
  },
];

module.exports = { data: sampleReports };
