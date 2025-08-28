//importing
const express = require('express');
const User = require('./Users');
const cors = require('cors');
const bodyparser = require('body-parser');
const Note = require('./Upload');
const Assist = require('./Assistu');

let logg = false;
//usage 
const app = express();
//app.use(bodyparser.json('')); //json to js
app.use(cors({
    origin: 'http://localhost:5173',
}));
app.use(express.json({ limit: '10mb' })); // allow 10MB body size
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // also allow 10MB in URL encoded form



//mongo db
const mongoose = require('mongoose');
mongoose.connect('enter your url', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("mongo connected"))
    .catch((err) => console.log("mongo not connected"));

// Signup Route
app.post('/Signup', async (req, res) => {
    const { username, password, email } = req.body;//storing values in req.body
    const uexist = await User.findOne({ username });

    if (uexist) {
        return res.status(400).json({ message: 'user already exist' });
    }
    const newUser = new User({ username, password, email });
    await newUser.save();

    res.status(200).json({ message: 'signup successful' });
});

//Login Route
app.post('/Login', async (req, res) => {
    const { username, password } = req.body;
    const uexist = await User.findOne({ username, password });

    if (!uexist) {
        return res.status(400).json({ message: 'incorrect information' });
    }

    res.status(200).json({ message: 'login successful', username: uexist.username });
    logg = true;
});

//upload notes
app.post('/uploadnotes', async (req, res) => {
    const { username, details, cost, pdf } = req.body;

    if (!details || !cost || !pdf) {
        return res.status(400).json({ message: 'Missing details, pay or pdf field' });
    }

    try {
        const note = new Note({username, details, cost, pdf });
        await note.save();

        res.status(200).json({ message: 'Note uploaded successfully!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to upload note-> check type or size' });
    }
})

//upload assistance
app.post('/uploadwork', async (req, res) => {
    const { username, details, cost } = req.body;

    if (!details || !cost) {
        return res.status(400).json({ message: 'Missing details or pay field' });
    }

    try {
        const assist = new Assist({ username, details, cost });
        await assist.save();

        res.status(200).json({ message: 'Assist upload successful' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'upload failed -> check connection' });
    }
})

//editing profile
app.post('/updateprofile', async (req, res) => {
    const { username, profilepic, bio } = req.body;



    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'user not found' });
        }

        user.profilepic = profilepic;
        user.bio = bio;
        await user.save();

        res.status(200).json({ message: 'profile updated' });

    }
    catch (err) {
        console.error('profile update failed', err);
        res.status(500).json({ message: 'server error updating profile' });
    }
});

//you profile getting
app.post('/getprofile', async (req, res) => {
    const { username } = req.body; // ✅ Only username is needed

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        res.status(200).json({
            username: user.username,
            profilepic: user.profilepic, // fallback default
            bio: user.bio || 'No bio yet.',
        });
        
    } catch (err) {
        console.error('Error fetching profile:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

//you page posts 
app.post('/getuserposts', async (req, res) => {
    const { username } = req.body;

    try {
        // Fetch posts from both the Assist and Note models
        const assistPosts = await Assist.find({ username });
        const notePosts = await Note.find({ username }); // Assuming Note model is already defined

        // Combine both results into one array
        const allPosts = [...assistPosts, ...notePosts];

        if (!allPosts || allPosts.length === 0) {
            return res.status(200).json({ posts: [] }); // Send empty array if no posts
        }

        res.status(200).json({ posts: allPosts }); // Send combined posts
    } catch (error) {
        console.error('Error fetching posts for user:', error);
        res.status(500).json({ message: 'Server error fetching posts' });
    }
});




app.get('/getallposts', async (req, res) => {
    const { username } = req.query; // Get the logged-in username from the query parameters

    try {
        // Fetch posts from both collections
        const [notePosts, assistPosts] = await Promise.all([
            Note.find({}), // Fetch all posts from the Note collection
            Assist.find({}), // Fetch all posts from the Assist collection
        ]);

        // Combine the posts from both collections
        const allPosts = [...notePosts, ...assistPosts];

        // Filter out posts that belong to the logged-in user
        const filteredPosts = allPosts.filter(post => post.username !== username);

        if (filteredPosts.length === 0) {
            return res.status(400).json({ message: 'No posts available from other users' });
        }

        res.status(200).json({ posts: filteredPosts });
    } catch (error) {
        console.error('Error fetching all posts:', error);
        res.status(500).json({ message: 'Server error fetching posts' });
    }
});

// DELETE post by ID (for both Note and Assist)
app.delete('/deletepost/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const deletedNote = await Note.findByIdAndDelete(id);
        const deletedAssist = !deletedNote ? await Assist.findByIdAndDelete(id) : null;

        if (!deletedNote && !deletedAssist) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post deleted successfully' });
    } catch (err) {
        console.error('Error deleting post:', err);
        res.status(500).json({ message: 'Server error deleting post' });
    }
});

// PUT route to update a post
app.put('/editpost/:id', async (req, res) => {
    const { id } = req.params;
    const { details, cost } = req.body;

    try {
        let updated = await Note.findByIdAndUpdate(id, { details, cost }, { new: true });
        if (!updated) {
            updated = await Assist.findByIdAndUpdate(id, { details, cost }, { new: true });
        }

        if (!updated) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post updated successfully', post: updated });
    } catch (err) {
        console.error('Error updating post:', err);
        res.status(500).json({ message: 'Server error updating post' });
    }
});

app.get('/checklogin', async (req, res) => {
    res.json({ loggedin: logg });
})

app.get('/logout', async (req, res) => {
    logg = false;
    res.status(200).json({ message: 'Logout successful' });
})

//Port listening
app.listen(5000, () => {
    console.log(`Server running...`);
}
);